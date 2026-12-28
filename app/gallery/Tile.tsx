import Image from 'next/image';
import Link from 'next/link';
import { IconPlay, IconPost, IconArrow } from '@/components/Icons';
import { postCover, type GalleryPost } from '@/lib/gallery/core';
import { tributeId } from '@/lib/gallery/editorial';
import s from './gallery.module.css';

export function PostDate({date}: {date:string|null}) {
  return date && <time dateTime={date}>{new Date(date).toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'short',year:'numeric'})}</time>;
}

export function Tile({post, related=false}: {post: GalleryPost; related?:boolean}) {
  const src=postCover(post);
  const videos=post.media.filter(m=>m.kind==='video').length;
  const photos=post.media.length-videos;
  const text=!post.media.length;
  const count = [
    photos ? photos + (photos===1?' photo':' photos') : '',
    videos ? videos + (videos===1?' video':' videos') : '',
  ].filter(Boolean).join(' · ');
  const Heading=related?'h3':'h2';
  return <Link prefetch={false} href={'/gallery/'+post.id} className={s.tile}>
    <div className={s.frame} data-text={text} data-portrait={post.id === tributeId || undefined}>
      {src && <Image unoptimized className={s.cover} src={src} alt={post.media.find(m=>m.src===src || m.poster===src)?.alt || post.title} fill/>}
      {text && <div className={s.update}><IconPost/><p>{post.caption}</p></div>}
      {!text && <span className={s.badge}>{videos ? <IconPlay/> : <PhotoIcon/>}{count}</span>}
      {videos>0 && <span aria-hidden="true" className={s.play}><IconPlay/></span>}
    </div>
    <div className={s.words}>
      <div>
        {(text || post.publishedAt) && <div className={s.meta}>{text && <span>Store update</span>}<PostDate date={post.publishedAt}/></div>}
        <Heading>{post.title}</Heading>
      </div>
      <span className={s.open}><IconArrow size={19}/></span>
    </div>
  </Link>;
}

export function PhotoIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7">
    <rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="9" cy="9" r="1.8"/><path d="m4 18 5-5 3 3 4-5 5 6" strokeLinejoin="round"/>
  </svg>;
}
