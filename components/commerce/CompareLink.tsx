'use client';

import { useEffect, useState, lazy, Suspense } from 'react';
import { usePathname } from 'next/navigation';
import { comparisonHref } from '@/lib/commerce/comparison';
import type { Choice } from '@/lib/commerce/core';
import { trackAction } from '../WebsiteAnalytics';

const showEvent = 'mw:compare';
const CompareDialog = lazy(() => import('./CompareDialog'));

export function CompareIcon() {
  return <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 7h17m-4-4 4 4-4 4M21 17H4m4 4-4-4 4-4"/>
  </svg>;
}

export function CompareLink({choice, name, label = 'Compare', className = ''}: {
  choice?:Choice | string; name?:string; label?:string; className?:string;
}) {
  const selection = typeof choice === 'string' ? {productId:choice,variant:'',colour:''} : choice;
  return <a href={comparisonHref(selection ? [selection] : [])} className={'mw-compare-link '+className}
    aria-label={name ? name + ' को Compare में जोड़िए' : label} aria-haspopup="dialog"
    onClick={event => {
      if (event.button !== 0 || event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
      const open = new CustomEvent(showEvent,{detail:selection,cancelable:true});
      if (!window.dispatchEvent(open)) {
        event.preventDefault();
        trackAction('compare',selection?.productId || 'products');
      }
    }}><CompareIcon/>{label}</a>;
}

export function CompareHost() {
  return <CompareLauncher key={usePathname()}/>;
}

function CompareLauncher() {
  const [request,setRequest] = useState<{choice?:Choice} | null>(null);
  useEffect(() => {
    function show(event: Event) {
      event.preventDefault();
      setRequest({choice:(event as CustomEvent<Choice>).detail});
    }
    window.addEventListener(showEvent,show);
    return () => window.removeEventListener(showEvent,show);
  },[]);
  if (!request) return null;
  return <Suspense fallback={<div role="status" className="cm-loading">Compare खुल रहा है…</div>}>
    <CompareDialog choice={request.choice} close={() => setRequest(null)}/>
  </Suspense>;
}
