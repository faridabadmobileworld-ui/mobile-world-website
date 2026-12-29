import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { shop } from '@/data/shop';
import { breadcrumbSchema, jsonLdScript } from '@/data/schema';
import { IconChevL,IconChevR,IconWhatsApp,IconPin } from '@/components/Icons';
import { postCover } from '@/lib/gallery/core';
import { galleryDetail, galleryView } from '@/lib/gallery/highlights';
import { tributeId, withTribute } from '@/lib/gallery/editorial';
import { galleryForDisplay } from '@/lib/gallery/store';
import { Album,Share } from '../Interactions';
import { PostDate,Tile } from '../Tile';
import s from '../gallery.module.css';

export const dynamic='force-dynamic';
type Props = { params: Promise<{id:string}> };

async function getDetail(id: string) {
  const managed = await galleryForDisplay();
  if (id === tributeId) {
    const posts = withTribute(galleryView(managed).posts);
    return {
      posts, post: posts[0], position: 0, showingHighlights: false,
      more: { href: '/posts/' + tributeId, label: 'हमारी Thank You Post पढ़िए' },
    };
  }
  const detail = galleryDetail(managed, id);
  if (detail === 'gallery') redirect('/gallery');
  if (detail === 'missing') notFound();
  const posts = withTribute(detail.posts);
  return { ...detail, posts, position: posts.findIndex(post => post.id === id) };
}

export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {post,showingHighlights}=await getDetail((await params).id);
  const title=post.title, description=(post.caption || post.media[0]?.alt || title).slice(0,155);
  const path='/gallery/'+post.id;
  const cover=postCover(post)||'/showcase/assets/customers.webp';
  const alt=post.media.find(m=>m.src===cover || m.poster===cover)?.alt || title;
  return {
    ...(showingHighlights && {robots:{index:false,follow:true}}),
    title,description,alternates:{canonical:path},
    openGraph:{type:'article',title,description,url:path,siteName:shop.name,locale:'hi_IN',
      images:[{url:cover,alt}],publishedTime:post.publishedAt ?? undefined,
      modifiedTime:post.updatedAt || undefined},
    twitter:{card:'summary_large_image',title,description,images:[cover]},
  };
}
export default async function Page({params}:Props){
  const {id}=await params;
  const {posts,post,position,more,showingHighlights}=await getDetail(id);
  const path='/gallery/'+post.id;
  const url=shop.siteUrl+path;
  const breadcrumb=breadcrumbSchema(path,post.title,[{name:'दुकान की Gallery',href:'/gallery'}]);
  const related=posts.filter(p=>p.id!==id).slice(0,3);
  const schema=showingHighlights ? {
    '@context':'https://schema.org','@type':'WebPage',name:post.title,description:post.caption,url,
  } : {
    '@context':'https://schema.org','@type':'SocialMediaPosting',headline:post.title,
    ...(post.caption && {articleBody:post.caption}),url,mainEntityOfPage:url,
    ...(post.publishedAt && {datePublished:post.publishedAt}),
    ...(post.updatedAt && {dateModified:post.updatedAt}),
    author:{'@type':'Organization','@id':shop.siteUrl+'/#store',name:shop.name,url:shop.siteUrl},
    isPartOf:{'@type':'CollectionPage',url:shop.siteUrl+'/gallery',name:'दुकान की Gallery'},
    image:post.media.filter(m=>m.kind==='photo').map(m=>({'@type':'ImageObject',contentUrl:shop.siteUrl+m.src,caption:m.alt})),
    video:post.media.filter(m=>m.kind==='video' && m.poster && post.publishedAt).map(m=>({
      '@type':'VideoObject',name:post.title,description:m.alt,contentUrl:shop.siteUrl+m.src,thumbnailUrl:shop.siteUrl+m.poster,uploadDate:post.publishedAt,
    })),
  };
  return <div className={s.shell}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLdScript([schema,breadcrumb])}}/>
    <nav className={s.postNav} aria-label="Gallery की posts">
      <Link href="/gallery" prefetch={false} className={s.back}><IconChevL/> दुकान की Gallery</Link>
      {posts.length>1 && <div>
        {position>0 && <Link prefetch={false} href={'/gallery/'+posts[position-1].id} aria-label={'पिछली post · '+posts[position-1].title}><IconChevL/></Link>}
        <span>{position+1} / {posts.length}</span>
        {position<posts.length-1 && <Link prefetch={false} href={'/gallery/'+posts[position+1].id} aria-label={'अगली post · '+posts[position+1].title}><IconChevR/></Link>}
      </div>}
    </nav>
    <article className={s.detail} data-portrait={post.id === tributeId || undefined}>
      {post.media.length>0 && <Album key={post.id} media={post.media}/>}
      <div className={s.info}>
        <div className={s.byline}>{shop.name} · फ़रीदाबाद <PostDate date={post.publishedAt}/></div>
        <h1>{post.title}</h1>
        {post.caption && <p>{post.caption}</p>}
        <div className={s.actions}>
          {post.id !== tributeId && <a href={shop.phone.whatsapp+'?text='+encodeURIComponent('नमस्ते, इस post के बारे में जानकारी चाहिए। '+url)} target="_blank" rel="noopener noreferrer"><IconWhatsApp/>WhatsApp</a>}
          {more && <Link href={more.href}>{more.label}</Link>}
          <Link href="/visit"><IconPin/>Store का रास्ता</Link>
          <Share title={post.title} path={path}/>
        </div>
      </div>
    </article>
    <p className={s.privacy}><Link href="/privacy#photos">अपनी Photo या Video हटवाने के लिए अनुरोध कीजिए</Link></p>
    {related.length>0 && <section><h2 className={s.more}>{shop.name} की और posts</h2><div className={s.grid}>{related.map(p=><Tile key={p.id} post={p} related/>)}</div></section>}
  </div>;
}
