import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { shop } from '@/data/shop';
import { jsonLdScript } from '@/data/schema';
import { IconChevL,IconWhatsApp,IconPin } from '@/components/Icons';
import { postCover } from '@/lib/gallery/core';
import { publicGallery } from '@/lib/gallery/store';
import { Album,Share } from '../Interactions';
import { PostDate,Tile } from '../Tile';
import s from '../gallery.module.css';

export const dynamic='force-dynamic';
type Props = { params: Promise<{id:string}> };

export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {id}=await params;
  const post=(await publicGallery()).find(p=>p.id===id);
  if (!post) notFound();
  const title=post.title, description=(post.caption || post.media[0]?.alt || title).slice(0,155);
  const path='/gallery/'+post.id;
  const cover=postCover(post)||'/og-image.jpg';
  return {
    title,description,alternates:{canonical:path},
    openGraph:{type:'article',title,description,url:path,siteName:shop.name,locale:'hi_IN',
      images:[{url:cover,alt:post.media[0]?.alt || title}],publishedTime:post.publishedAt ?? undefined},
    twitter:{card:'summary_large_image',title,description,images:[cover]},
  };
}
export default async function Page({params}:Props){
  const {id}=await params;
  const posts=await publicGallery();
  const post=posts.find(p=>p.id===id);
  if (!post) notFound();
  const path='/gallery/'+post.id;
  const url=shop.siteUrl+path;
  const related=posts.filter(p=>p.id!==id).slice(0,3);
  const schema={
    '@context':'https://schema.org','@type':'SocialMediaPosting',headline:post.title,
    ...(post.caption && {articleBody:post.caption}),url,mainEntityOfPage:url,
    ...(post.publishedAt && {datePublished:post.publishedAt}),
    ...(post.updatedAt && {dateModified:post.updatedAt}),
    author:{'@type':'Organization',name:shop.name,url:shop.siteUrl},
    image:post.media.filter(m=>m.kind==='photo').map(m=>({'@type':'ImageObject',contentUrl:shop.siteUrl+m.src,caption:m.alt})),
    video:post.media.filter(m=>m.kind==='video' && m.poster && post.publishedAt).map(m=>({
      '@type':'VideoObject',name:post.title,description:m.alt,contentUrl:shop.siteUrl+m.src,thumbnailUrl:shop.siteUrl+m.poster,uploadDate:post.publishedAt,
    })),
  };
  return <div className={s.shell}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLdScript(schema)}}/>
    <Link href="/gallery" className={s.back}><IconChevL/> Store Gallery</Link>
    <article className={s.detail}>
      {post.media.length>0 && <Album media={post.media}/>}
      <div className={s.info}>
        <div className={s.byline}>{shop.name} · Faridabad <PostDate date={post.publishedAt}/></div>
        <h1>{post.title}</h1>
        {post.caption && <p>{post.caption}</p>}
        <div className={s.actions}>
          <a href={shop.phone.whatsapp+'?text='+encodeURIComponent('नमस्ते, इस post के बारे में जानकारी चाहिए। '+url)} target="_blank" rel="noopener noreferrer"><IconWhatsApp/>WhatsApp</a>
          <Link href="/visit"><IconPin/>Directions</Link>
          <Share title={post.title} path={path}/>
        </div>
      </div>
    </article>
    {related.length>0 && <section><h2 className={s.more}>More from {shop.name}</h2><div className={s.grid}>{related.map(p=><Tile key={p.id} post={p}/>)}</div></section>}
  </div>;
}
