'use client';

import { useActionState } from 'react';
import { signInToGallery } from './actions';

export function GalleryLogin() {
  const [message, action, pending] = useActionState(signInToGallery, '');
  return <form className="ma-card ma-login" action={action}>
    <p className="ma-eyebrow">MOBILE WORLD FARIDABAD</p>
    <h2>Owner login</h2>
    <label>Owner Dashboard का password
      <input name="password" type="password" required autoComplete="current-password" maxLength={200} />
    </label>
    {message && <p role="alert" className="ma-error">{message}</p>}
    <button type="submit" className="ma-primary" disabled={pending}>{pending ? 'Login हो रहा है…' : 'Login कीजिए'}</button>
  </form>;
}
