'use client';

import { useEffect, useRef } from 'react';
import type { Choice } from '@/lib/commerce/core';
import { ComparisonPanel } from './ComparisonPanel';

export default function CompareDialog({choice,close}:{choice?:Choice;close:()=>void}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current!;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    el.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      el.close();
      document.body.style.overflow = overflow;
      previous?.focus({preventScroll:true});
    };
  },[]);
  return <dialog className="cm-dialog" ref={dialog} aria-labelledby="cm-heading" onCancel={close}
    onClick={e => { if (e.target === dialog.current) close(); }}>
    <div className="cm-page">
      <header className="cm-bar"><h2 id="cm-heading">Compare करें</h2>
        <button className="cm-x" type="button" onClick={close} aria-label="Compare बंद करें">×</button>
      </header>
      <ComparisonPanel add={choice} inline/>
    </div>
  </dialog>;
}
