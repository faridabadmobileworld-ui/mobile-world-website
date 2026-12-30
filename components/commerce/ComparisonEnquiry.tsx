import { useState } from 'react';
import type { ComparisonData } from '@/lib/compare/types';
import { IconWhatsApp } from '../Icons';
import { comparisonEnquiryDraft, questions, type Topic } from './comparisonEnquiryDraft';
import styles from './ComparisonEnquiry.module.css';

export function ComparisonEnquiry({ data }: { data: ComparisonData }) {
  const [topics, setTopics] = useState<Topic[]>([]);
  const draft = comparisonEnquiryDraft(data, topics);
  if (!draft) return null;

  return <details className={styles.enquiry}>
    <summary>
      <IconWhatsApp size={23} />
      <span>WhatsApp पर दाम और stock पूछें</span>
    </summary>
    <div className={styles.panel}>
      <fieldset>
        <legend>और क्या पूछना चाहेंगे?</legend>
        <div className={styles.topics}>
          {questions.map(({ label }) => <label key={label}>
            <input type="checkbox" checked={topics.includes(label)} onChange={e => {
              const checked = e.currentTarget.checked;
              setTopics(prev => checked ? [...prev, label] : prev.filter(t => t !== label));
            }} />
            {label}
          </label>)}
        </div>
      </fieldset>
      <div className={styles.preview}>
        <p>{draft.body}</p>
        <span>{draft.link}</span>
      </div>
      <CopyOrOpen key={draft.message} message={draft.message} href={draft.href} />
    </div>
  </details>;
}

function CopyOrOpen({ message, href }: { message: string; href: string }) {
  const [status, setStatus] = useState<'ready' | 'copied' | 'manual'>('ready');
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus('copied');
    } catch {
      setStatus('manual');
    }
  }

  return <>
    <div className={styles.actions}>
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label="इन विकल्पों के लिए WhatsApp खोलें">
        <IconWhatsApp size={19} /> WhatsApp खोलें
      </a>
      <button type="button" onClick={copy}>Message Copy करें</button>
    </div>
    <p className={styles.hint} role="status">
      {status === 'copied' ? 'Message और तुलना का link Copy हो गए।'
        : status === 'manual' ? 'नीचे दिए Message को चुनकर Copy करें।'
        : 'WhatsApp में Message पढ़कर आप ख़ुद भेजेंगे।'}
    </p>
    {status === 'manual' && <textarea aria-label="तुलना का पूरा Message" rows={5} readOnly
      value={message} onFocus={e => e.currentTarget.select()} />}
  </>;
}
