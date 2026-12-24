import Link from 'next/link';
import type { Metadata } from 'next';
import { ownerAccess } from '@/app/spin-admin-actions';
import { readGallery } from '@/lib/gallery/store';
import { GalleryEditor } from './Editor';
import { GalleryLogin } from './Login';
import '../analytics/analytics.css';
import styles from './editor.module.css';

export const metadata: Metadata = {
  title: 'Gallery · Owner Dashboard', robots: {index:false,follow:false}, referrer:'no-referrer',
};
export const dynamic = 'force-dynamic';

export default async function Page() {
  const access = await ownerAccess();
  const gallery = access === 'ready' ? await readGallery().catch(() => null) : null;
  return <div className={`mw-analytics ${styles.desk}`} data-gallery-admin="">
    <header className="ma-heading">
      <h1 className="ma-brand"><span>MW</span>Gallery</h1>
      <nav><Link href="/gallery">Public Gallery</Link><Link href="/admin/analytics">Owner Dashboard</Link></nav>
    </header>
    {process.env.VERCEL_ENV === 'preview' && <p className="ma-notes">Preview · यहाँ की posts Live website पर नहीं दिखेंगी।</p>}
    {gallery ? <GalleryEditor initial={gallery.posts}/> : access === 'login' ? <GalleryLogin/> : <section className="ma-card ma-login">
      <h2>{access === 'ready' || access === 'unavailable' ? 'Private storage अभी उपलब्ध नहीं है।' : 'Owner login ज़रूरी है।'}</h2>
      <p>{access === 'setup' ? 'अपने dashboard में owner setup पूरा कीजिए।' : 'कुछ देर बाद फिर कोशिश कीजिए।'}</p>
      <Link className="btn btn-d" href="/admin/analytics">Owner Dashboard</Link>
    </section>}
  </div>;
}
