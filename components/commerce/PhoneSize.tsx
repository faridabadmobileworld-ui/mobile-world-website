import { useState } from 'react';
import type { ComparisonData } from '@/lib/compare/types';
import { bodyDiagram, phoneMeasurements } from './phoneMeasurements';
import styles from './PhoneSize.module.css';

const colours = ['#184bca', '#ae400d', '#7834a3'];
const dashes = [undefined, '8 4', '2 4'];

export function PhoneSize({ data }: { data: ComparisonData }) {
  const [overlay, setOverlay] = useState(false);
  const size = phoneMeasurements(data);
  if (!size) return null;
  const { phones, heightGap, widthGap, weightGap } = size;
  const { boxes, span, tallest, widest } = bodyDiagram(phones, overlay);

  return <details className={styles.size}>
    <summary>
      <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <rect x="2" y="7" width="7" height="14" rx="1.5" />
        <rect x="12" y="3" width="10" height="18" rx="1.5" />
      </svg>
      Phones का Size मिलाएँ
    </summary>
    <div className={styles.body}>
      <div>
        <div className={styles.switcher} role="group" aria-label="Phone का आकार कैसे देखें">
          <button type="button" aria-pressed={!overlay} onClick={() => setOverlay(false)}>साथ-साथ</button>
          <button type="button" aria-pressed={overlay} onClick={() => setOverlay(true)}>Overlay</button>
        </div>
        <svg className={styles.diagram} viewBox={[-5, -5, span + 10, tallest + 10].join(' ')}
          aria-hidden="true" preserveAspectRatio="xMidYMid meet">
          {boxes.map((box, i) => <rect key={phones[i].id} {...box} fill={colours[i]}
            fillOpacity={overlay ? 0.035 : 0.09} stroke={colours[i]} strokeWidth={1.8}
            strokeDasharray={overlay ? dashes[i] : undefined} vectorEffect="non-scaling-stroke" />)}
          {boxes.map(({ x, y, height, width }, i) => {
            const labelY = y + height * (overlay ? (i + 1) / (phones.length + 1) : 0.5);
            const labelX = x + (overlay ? widest + 35 : width / 2);
            return <g key={phones[i].id} fill={colours[i]}>
              {overlay && <line x1={x + width} x2={labelX - 12} y1={labelY} y2={labelY}
                stroke={colours[i]} strokeWidth={1.7} strokeDasharray={dashes[i]} />}
              <text x={labelX} y={labelY} textAnchor="middle" dominantBaseline="central"
                fontSize={17} fontWeight={800}>{phones[i].letter}</text>
            </g>;
          })}
        </svg>
      </div>
      <div className={styles.legend}>
        <p>ऊँचाई × चौड़ाई{weightGap !== null && ' · वज़न'}</p>
        <ol>
          {phones.map((phone, i) => <li key={phone.id}>
            <b style={{ backgroundColor: colours[i] }}>{phone.letter}</b>
            <div><strong>{phone.name}</strong>{phone.label}</div>
          </li>)}
        </ol>
        <p>अधिकतम फ़र्क़</p>
        <dl>
          <div><dt>ऊँचाई</dt><dd>{heightGap} mm</dd></div>
          <div><dt>चौड़ाई</dt><dd>{widthGap} mm</dd></div>
          {weightGap !== null && <div><dt>वज़न</dt><dd>{weightGap} g</dd></div>}
        </dl>
      </div>
      <p className={styles.note}>माप पूरे Phone के हैं। Screen का माप अलग है। चित्र सिर्फ़ आपसी अनुपात दिखाता है।</p>
    </div>
  </details>;
}
