import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Form from 'next/form';
import { IconPin,IconSearch,IconGrid,IconInstagram,IconYouTube,IconFacebook,IconPlay,IconPost,IconChevL,IconChevR } from '@/components/Icons';
import { shop } from '@/data/shop';
import { breadcrumbSchema, jsonLdScript } from '@/data/schema';
import { withSocialMetadata } from '@/lib/page-metadata';
import { galleryForDisplay } from '@/lib/gallery/store';
import { browse, filters, type Filter } from '@/lib/gallery/core';
import { Tile, PhotoIcon } from './Tile';
import { Share } from './Interactions';
import s from './gallery.module.css';

export const dynamic='force-dynamic';
type Props = {searchParams: Promise<{type?:string;q?:string;page?:string}>};
const title = 'Store Gallery · Jawahar Colony, Faridabad';
const labels = {all:'All posts',photos:'Photos',videos:'Videos',updates:'Updates'};
const icons = {all:IconGrid,photos:PhotoIcon,videos:IconPlay,updates:IconPost};
function href(type:Filter,q:string,page=1) {
  const params=new URLSearchParams();
  if(type!=='all') params.set('type',type);
  if(q) params.set('q',q);
  if(page>1) params.set('page',String(page));
  return '/gallery'+(params.size?'?'+params:'');
}

export async function generateMetadata({searchParams}:Props): Promise<Metadata> {
  const params=await searchParams;
  const requested=Number(params.page);
  // Match browse() when a previously valid page empties after an archive.
  // publicGallery is memoized for this render, including generateMetadata.
  const paginated=Number.isSafeInteger(requested) && requested>1 && !params.q && !params.type;
  const page=paginated ? browse((await galleryForDisplay()) ?? [],'','',requested).current : 1;
  const paged=page>1;
  return withSocialMetadata({
    title: title + (paged?' · '+page:''),
    description:shop.name+' की Gallery में दुकान की तस्वीरें, नए phones के video और '+shop.address.locality+' के store की ख़बरें देखिए।',
    alternates:{ canonical:href('all','',page) },
    ...(params.q||params.type||(paginated && page!==requested)?{robots:{index:false,follow:true}}:{}),
  });
}

export default async function Page({searchParams}:Props) {
  const params=await searchParams;
  const q=typeof params.q==='string' ? params.q.trim().slice(0,100) : '';
  const posts=await galleryForDisplay();
  const {filter,items,current,pages,total}=browse(posts ?? [],params.type || '',q,Number(params.page));
  const link=href(filter,q,current);
  const schema={
    '@context':'https://schema.org','@type':'CollectionPage',name:title,url:shop.siteUrl+link,
    breadcrumb:breadcrumbSchema('/gallery','Store Gallery'),
    mainEntity:{'@type':'ItemList',itemListElement:items.map((post,i)=>({
      '@type':'ListItem',position:(current-1)*12+i+1,url:shop.siteUrl+'/gallery/'+post.id,name:post.title,
    }))},
  };
  return <div className={s.shell}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLdScript(schema)}}/>
    <header className={s.hero} data-motion="off">
      <div className={s.intro}>
        <span className={s.handle}>@mobileworldfaridabad</span>
        <h1>Store <span>Gallery</span></h1>
        <Link className={s.location} href="/visit"><IconPin/>{shop.address.locality}, {shop.address.city}</Link>
        <div className={s.social}>
          <a href={shop.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><IconInstagram/></a>
          <a href={shop.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"><IconYouTube/></a>
          <a href={shop.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><IconFacebook/></a>
          <Share title={shop.name+' · Gallery'} path="/gallery"/>
        </div>
      </div>
      <div className={s.storefront}>
        <Image src="/shop-exterior.webp" alt={shop.name+' · '+shop.address.road} fill unoptimized loading="eager"/>
      </div>
    </header>
    {posts === null ? (
      <section className={s.empty} aria-label="Gallery updates">
        <p role="status">अभी यहाँ फ़ोटो और वीडियो लोड नहीं हो पाए।</p>
        <p><a href={shop.social.instagram} target="_blank" rel="noopener noreferrer">Instagram पर देखें</a>
          {" · "}<a href={shop.social.youtube} target="_blank" rel="noopener noreferrer">YouTube पर देखें</a></p>
        <a href={href(filter,q,current)}>फिर से कोशिश करें</a>
      </section>
    ) : <>
    <div className={s.tools}>
      <nav aria-label="Filter posts">{filters.map(f=>{
        const Icon=icons[f];
        return <Link key={f} href={href(f,q)} scroll={false} prefetch={false} aria-current={f===filter?'page':undefined}><Icon/>{labels[f]}</Link>;
      })}</nav>
      <Form action="/gallery" prefetch={false} scroll={false} role="search" aria-label="Search gallery posts" key={filter+q} className={s.search}>
        {filter!=='all' && <input type="hidden" name="type" value={filter}/>}
        <input aria-label="Search gallery" type="search" name="q" maxLength={100} placeholder="Search gallery" defaultValue={q}/>
        <button aria-label="Search gallery" type="submit"><IconSearch/></button>
      </Form>
    </div>
    <div role="status" className={q?s.query:s.sr}>
      <span>{total} {total===1?'post':'posts'}{q && <> · “{q}”</>}</span>
      {q && <Link href={href(filter,'')} prefetch={false} scroll={false}>Clear search ×</Link>}
    </div>
    <section className={s.grid} aria-label={labels[filter]}>
      {items.map(p=><Tile key={p.id} post={p}/>)}
    </section>
    {!items.length && <p className={s.empty}>{posts.length?'कोई post नहीं मिली।':'अभी कोई post नहीं है।'} {posts.length>0 && <Link href="/gallery" prefetch={false}>सभी posts देखिए</Link>}</p>}
    {pages>1 && <nav className={s.pages} aria-label="Pages">
      {current>1 && <Link prefetch={false} href={href(filter,q,current-1)}><IconChevL/>Previous</Link>}
      <span>{current} / {pages}</span>
      {current<pages && <Link prefetch={false} href={href(filter,q,current+1)}>Next<IconChevR/></Link>}
    </nav>}
    </>}
    <p className={s.privacy}><Link href="/privacy#photos">अपनी फ़ोटो या वीडियो हटवाने का अनुरोध करें</Link></p>
  </div>;
}
