'use server';

import { randomUUID } from 'node:crypto';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { adminLogin, requireOwnerAccess } from '@/app/spin-admin-actions';
import { transactPrivate } from '@/app/spin-store';
import { applyPost, GalleryError, mediaSources, validatePost, type GalleryInput, type GalleryPost, type GalleryState } from '@/lib/gallery/core';
import { initialGallery, originalMedia } from '@/lib/gallery/collection';
import { galleryPath } from '@/lib/gallery/store';
import { verifyMedia } from '@/lib/gallery/media';

export async function signInToGallery(_previous: string, form: FormData) {
  const password = form.get('password');
  if (!password || typeof password !== 'string') return 'Owner password डालें।';
  const result = await adminLogin(password);
  if (!result.ok) return result.message;
  redirect('/admin/gallery');
}

export async function saveGalleryPost(raw: GalleryInput): Promise<{ok:true;post:GalleryPost}|{ok:false;error:string}> {
  try { await requireOwnerAccess(); } catch { return {ok:false,error:'Owner login फिर से कीजिए।'}; }
  try {
    const input = validatePost(raw,originalMedia);
    const files = mediaSources(input.media).filter(s => s.startsWith('/api/'));
    if (!(await Promise.all(files.map(verifyMedia))).every(Boolean)) {
      throw new GalleryError('Media verify नहीं हुआ। अपनी file और connection जाँचिए।');
    }
    const id = input.id || randomUUID();
    const post = await transactPrivate<GalleryState,GalleryPost>(galleryPath, initialGallery, state => ({
      value:applyPost(state,input,id,new Date().toISOString()),changed:true,
    }));
    revalidatePath('/gallery');
    revalidatePath('/gallery/' + id);
    revalidatePath('/sitemap.xml');
    revalidatePath('/admin/gallery');
    return {ok:true,post};
  } catch (e) {
    return {ok:false,error:e instanceof GalleryError ? e.message : 'Post save नहीं हुई। Connection जाँचकर फिर कोशिश कीजिए।'};
  }
}
