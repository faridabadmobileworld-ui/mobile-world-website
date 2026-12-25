'use server';

import { randomUUID } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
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

export async function saveGalleryPost(raw: GalleryInput, privacyChecked = false): Promise<{ok:true;post:GalleryPost}|{ok:false;error:string}> {
  try { await requireOwnerAccess(); } catch { return {ok:false,error:'Owner login फिर से कीजिए।'}; }
  try {
    const input = validatePost(raw,originalMedia);
    if (input.status === 'published' && input.media.length && privacyChecked !== true) {
      throw new GalleryError('Publish से पहले अनुमति, निजी जानकारी और product की क़ीमत की जाँच की पुष्टि करें।');
    }
    // Verify each distinct private object once per save, including video posters.
    const files = [...new Set(mediaSources(input.media).filter(s => s.startsWith('/api/')))];
    if (!(await Promise.all(files.map(verifyMedia))).every(Boolean)) {
      throw new GalleryError('Media verify नहीं हुआ। अपनी file और connection जाँचिए।');
    }
    const id = input.id || randomUUID();
    const post = await transactPrivate<GalleryState,GalleryPost>(galleryPath, initialGallery, state => {
      // Compare against the fresh record on every retry. Stale revisions must
      // still reach applyPost's conflict check even when their content matches.
      const current = input.id && state.posts.find(p => p.id === input.id);
      if (current && current.revision === input.revision && current.status === input.status &&
          current.title === input.title && current.caption === input.caption &&
          isDeepStrictEqual(current.media, input.media)) {
        return {value:current, changed:false};
      }
      return {value:applyPost(state,input,id,new Date().toISOString()), changed:true};
    });
    if (post.revision === input.revision) return {ok:true,post};
    revalidatePath('/gallery');
    revalidatePath('/gallery/' + id);
    revalidatePath('/sitemap.xml');
    revalidatePath('/admin/gallery');
    return {ok:true,post};
  } catch (e) {
    return {ok:false,error:e instanceof GalleryError ? e.message : 'Post save नहीं हुई। Connection जाँचकर फिर कोशिश कीजिए।'};
  }
}
