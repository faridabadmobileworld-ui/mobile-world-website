'use client';

import Image from 'next/image';
import { IconChevL, IconChevR } from '@/components/Icons';
import { useEffect, useRef, useState } from 'react';
import { galleryPriceIssue, type GalleryMedia, type GalleryPost } from '@/lib/gallery/core';
import { uploadMedia, uploadVideoPoster } from '@/lib/gallery/upload';
import { uploadFormat } from '@/lib/gallery/media-rules';
import { saveGalleryPost } from './actions';
import styles from './editor.module.css';

type Status = GalleryPost['status'];
type EditorPost = Pick<GalleryPost, 'id' | 'revision' | 'status' | 'title' | 'caption' | 'media'>;
const blank: EditorPost = { id: '', revision: 0, status: 'draft', title: '', caption: '', media: [] };
const statusNames = { draft: 'Draft', published: 'Published', archived: 'Archived' };
const formats = ['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm'];
const dateLabel = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'Asia/Kolkata' });

export function GalleryEditor({ initial }: { initial: GalleryPost[] }) {
  const [posts, setPosts] = useState(initial);
  const [post, setPost] = useState<EditorPost>(blank);
  const [filter, setFilter] = useState<Status | 'all'>('all');
  const [search, setSearch] = useState('');
  const [dirty, setDirty] = useState(false);
  const [privacyChecked, setPrivacyChecked] = useState(false);
  const [progress, setProgress] = useState('');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const picker = useRef<HTMLInputElement>(null);
  // Keep selections private on this device until Save. Retain completed uploads for retries.
  const selections = useRef(new Map<string, { file: File; uploaded?: string; poster?: string }>());
  const busy = !!progress;
  const published = post.status === 'published';
  const archived = post.status === 'archived';
  const priceIssue = galleryPriceIssue(post);
  const results = posts.filter(p => (filter === 'all' || p.status === filter)
    && (p.title + ' ' + p.caption).toLowerCase().includes(search.trim().toLowerCase()));

  useEffect(() => {
    const files = selections.current;
    return () => { files.forEach((_, src) => URL.revokeObjectURL(src)); };
  }, []);

  useEffect(() => {
    if (!dirty && !busy) return;
    const guard = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ''; };
    window.addEventListener('beforeunload', guard);
    return () => window.removeEventListener('beforeunload', guard);
  }, [dirty, busy]);

  function loadPost(next: EditorPost) {
    selections.current.forEach((_, src) => URL.revokeObjectURL(src));
    selections.current.clear();
    setPost(next);
    setPrivacyChecked(false);
    setDirty(false);
    setError('');
    setNotice('');
  }

  function choose(next: EditorPost) {
    if (busy || (dirty && !window.confirm('बिना Save किए अपने बदलाव छोड़ना चाहते हैं?'))) return;
    loadPost(next);
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: 'start' });
  }

  function edit(change: Partial<Pick<EditorPost, 'title' | 'caption' | 'media'>>) {
    setPost(current => ({ ...current, ...change }));
    setPrivacyChecked(false);
    setDirty(true);
    setError('');
    setNotice('');
  }

  function selectFiles(files: File[]) {
    if (busy || files.length === 0) return;
    setNotice('');
    if (files.length + post.media.length > 8) return setError('एक post में कुल 8 photos या videos जोड़ सकते हैं।');
    for (const file of files) {
      if (!uploadFormat(file.type, file.size)) return setError(file.name + ' नहीं जोड़ सकते। File का format और size जाँचें।');
    }
    const added = files.map((file): GalleryMedia => {
      const src = URL.createObjectURL(file);
      selections.current.set(src, { file });
      return { src, kind: file.type.startsWith('video/') ? 'video' : 'photo', alt: '' };
    });
    edit({ media: [...post.media, ...added] });
  }

  function move(index: number, delta: number) {
    const media = [...post.media];
    const item = media.splice(index, 1)[0];
    media.splice(index + delta, 0, item);
    edit({ media });
  }

  function remove(index: number) {
    const src = post.media[index].src;
    if (selections.current.delete(src)) URL.revokeObjectURL(src);
    edit({ media: post.media.filter((_, i) => i !== index) });
  }

  async function save(status: Status) {
    if (busy) return;
    const title = post.title.trim(), caption = post.caption.trim();
    setNotice('');
    if (!title) return setError('Post का title लिखें।');
    if (!caption && !post.media.length) return setError('कुछ लिखें या कोई photo या video जोड़ें।');
    // Confirm before uploading any file for public display. A private draft stays possible.
    if (status === 'published' && priceIssue) return setError(priceIssue);
    if (status === 'published' && post.media.length && !privacyChecked)
      return setError('Publish से पहले अनुमति, निजी जानकारी और product की क़ीमत की जाँच की पुष्टि करें।');
    if (status === 'archived' && !window.confirm('इस post को Gallery से हटाकर Archive में रखें? बाद में वापस ला सकते हैं।')) return;
    setError('');
    setProgress('Save हो रहा है…');
    try {
      const media: GalleryMedia[] = [];
      for (const item of post.media) {
        const selected = selections.current.get(item.src);
        if (selected && !selected.uploaded) {
          const label = 'Upload ' + (media.length + 1) + '/' + post.media.length;
          setProgress(label);
          try {
            selected.uploaded = await uploadMedia(selected.file, value => setProgress(label + ' · ' + Math.round(value) + '%'));
          } catch (err) {
            return setError(err instanceof Error ? err.message : 'Upload पूरा नहीं हुआ। फिर कोशिश करें।');
          }
          if (item.kind === 'video') {
            setProgress('Video का cover बन रहा है…');
            selected.poster = await uploadVideoPoster(selected.file).catch(() => undefined);
          }
        }
        const poster = selected?.poster ?? item.poster;
        media.push({ kind: item.kind, src: selected?.uploaded ?? item.src, alt: item.alt.trim() || title, ...(poster && { poster }) });
      }
      setProgress('Save हो रहा है…');
      const result = await saveGalleryPost({ id: post.id, revision: post.revision, status, title, caption, media }, privacyChecked);
      if (!result.ok) return setError(result.error);
      const saved = result.post;
      setPosts(current => [saved, ...current.filter(p => p.id !== saved.id)]);
      loadPost(saved);
      setSearch('');
      setFilter('all');
      setNotice(status === 'published' ? 'Post Gallery में दिख रही है।' : status === 'archived' ? 'Post Archive में रख दी है।' : 'Draft सुरक्षित है।');
    } catch {
      setError('Save पूरा नहीं हुआ। Internet और owner login जाँचकर फिर कोशिश करें।');
    } finally {
      setProgress('');
    }
  }

  return <div className={styles.editor}>
    <section className={styles.panel} aria-labelledby="post-heading">
      <div className={styles.row}>
        <h2 id="post-heading" tabIndex={-1} ref={heading}>{post.id ? 'Edit post' : 'New post'}</h2>
        {post.id && <button type="button" onClick={() => choose(blank)} disabled={busy}>+ New post</button>}
      </div>
      <fieldset disabled={busy} className={styles.fields} aria-busy={busy}>
        <label>Title
          <input value={post.title} maxLength={110} required placeholder="आज Store में क्या नया है?" onChange={e => edit({ title: e.target.value })}/>
        </label>
        <label>Caption
          <textarea rows={4} value={post.caption} maxLength={3000} placeholder="अपने शब्दों में लिखें…" onChange={e => edit({ caption: e.target.value })}/>
        </label>
        {post.media.length > 0 && <ol className={styles.media}>
          {post.media.map((item, i) => <li key={item.src}>
            <div className={styles.preview}>
              {item.kind === 'video'
                ? <video controls playsInline preload="metadata" poster={item.poster} aria-label={item.alt || post.title || 'Video ' + (i + 1)} src={item.src}/>
                : <Image unoptimized fill alt={item.alt || post.title || 'Photo ' + (i + 1)} src={item.src}/>}
            </div>
            <div className={styles.tools}>
              <strong>{i + 1}</strong>
              <button type="button" disabled={!i} aria-label={'Move item ' + (i + 1) + ' earlier'} onClick={() => move(i, -1)}><IconChevL/></button>
              <button type="button" disabled={i === post.media.length - 1} aria-label={'Move item ' + (i + 1) + ' later'} onClick={() => move(i, 1)}><IconChevR/></button>
              <button type="button" aria-label={'Remove item ' + (i + 1)} onClick={() => remove(i)}>Remove</button>
            </div>
            <input aria-label={'Description for item ' + (i + 1)} value={item.alt} maxLength={180} placeholder="क्या दिख रहा है? (optional)"
              onChange={e => edit({ media: post.media.map((m, j) => j === i ? { ...m, alt: e.target.value } : m) })}/>
          </li>)}
        </ol>}
        <input ref={picker} type="file" hidden multiple accept={formats.join(',')} aria-label="Photos and videos"
          onChange={e => { selectFiles(Array.from(e.target.files ?? [])); e.target.value = ''; }}/>
        {post.media.length < 8 && <button className={styles.add} type="button" onClick={() => picker.current?.click()}>
          <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <rect x="2" y="5" width="17" height="16" rx="3"/><path d="m2 17 5-5 5 5 3-3 4 4M19 1v8m-4-4h8"/><circle cx="12" cy="10" r="1"/>
          </svg>
          <span>Add photos &amp; videos <small>{post.media.length}/8</small></span>
          <small>JPG, PNG, WebP · 10 MB &nbsp; / &nbsp; MP4, WebM · 100 MB</small>
        </button>}
        <p className={styles.hint}>Post में किसी product की क़ीमत न लिखें। Bill, IMEI, फ़ोन नंबर और दूसरी निजी जानकारी छिपाएँ।</p>
        {post.media.length > 0 && <label className={styles.privacy}>
          <input type="checkbox" checked={privacyChecked} onChange={e => setPrivacyChecked(e.target.checked)}/>
          <span>दिखने वाले ग्राहकों की अनुमति है। फ़ोटो, वीडियो, cover और आवाज़ में निजी जानकारी या किसी product की क़ीमत नहीं है।</span>
        </label>}
        <div className={styles.actions}>
          {post.id && !archived && <button type="button" disabled={dirty} onClick={() => save('archived')}>Archive</button>}
          {!published && <button type="button" onClick={() => save('draft')}>{archived ? 'Restore to draft' : 'Save draft'}</button>}
          <button type="button" className={styles.primary} onClick={() => save('published')}>{published ? 'Update post' : archived ? 'Republish' : 'Publish'}</button>
        </div>
      </fieldset>
      {error && <p role="alert" className={styles.error}>{error}</p>}
      <div role="status" className={styles.status}>
        {progress || notice || (dirty ? 'बदलाव अभी Save नहीं हुए हैं।' : post.id ? statusNames[post.status] : '')}
        {!dirty && published && priceIssue && <span className={styles.error}>यह post अभी public Gallery में छिपी है। {priceIssue}</span>}
        {!busy && !dirty && published && !priceIssue && <a href={'/gallery/' + post.id} target="_blank" rel="noopener noreferrer">View post</a>}
      </div>
    </section>

    <section className={styles.panel} aria-label="Post library">
      <div className={styles.row}>
        <h2>Posts <small>{posts.length}</small></h2>
        <select aria-label="Filter posts" value={filter} onChange={e => setFilter(e.target.value as typeof filter)}>
          <option value="all">All posts</option>
          <option value="published">Published</option>
          <option value="draft">Drafts</option>
          <option value="archived">Archived</option>
        </select>
      </div>
      <input type="search" aria-label="Search posts" placeholder="Title या caption ढूँढें" value={search} onChange={e => setSearch(e.target.value)}/>
      <ul className={styles.library}>
        {results.map(p => <li key={p.id}>
          <button type="button" disabled={busy} onClick={() => choose(p)} aria-current={p.id === post.id}>
            <span className={styles.label} data-status={p.status}>{p.status==='published' && galleryPriceIssue(p) ? 'Hidden · price' : statusNames[p.status]}</span>
            <small>{p.updatedAt ? dateLabel.format(new Date(p.updatedAt)) : 'Website collection'}</small>
            <strong>{p.title}</strong>
            <span className={styles.edit}>Edit</span>
          </button>
        </li>)}
      </ul>
      {!results.length && <p className={styles.hint}>{posts.length ? 'इस खोज में कोई post नहीं मिली।' : 'Save की हुई posts यहाँ दिखेंगी।'}</p>}
    </section>
  </div>;
}
