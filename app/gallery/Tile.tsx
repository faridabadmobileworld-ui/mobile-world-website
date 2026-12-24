import Image from 'next/image';
import Link from 'next/link';
import { IconPlay, IconPost, IconArrow } from '@/components/Icons';
import { postCover, type GalleryPost } from '@/lib/gallery/core';
import s from './gallery.module.css';

export function PostDate({date}: {date:string|null}) {
  return date && <time dateTime={date}>{new Date(date).toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'short',year:'numeric'})}</time>;
}

export function Tile({post}: {post: GalleryPost}) {
  const src=postCover(post);
  const hasVideo=post.media.some(m=>m.kind==='video');
  const text=!post.media.length;
  return <Link prefetch={false} href={'/gallery/'+post.id} className={s.tile} data-text={text}>
    {src && <Image unoptimized className={s.cover} src={src} alt={post.media[0].alt} fill/>}
    {!src && !text && <span className={s.emptyVideo}><IconPlay/></span>}
    <div className={s.badge}>
      {hasVideo ? <><IconPlay/>Video</> : text ? <><IconPost/>Update</> :
        <><PhotoIcon/>{post.media.length>1 ? post.media.length+' photos' : 'Photo'}</>}
    </div>
    <div className={s.words}>
      <PostDate date={post.publishedAt}/>
      <h2>{post.title}</h2>
      {text && <p>{post.caption}</p>}
    </div>
    <span className={s.open}><IconArrow size={18}/></span>
  </Link>;
}

export function PhotoIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7">
    <rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="9" cy="9" r="1.8"/><path d="m4 18 5-5 3 3 4-5 5 6" strokeLinejoin="round"/>
  </svg>;
}
