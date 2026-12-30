"use client";

import { useId, useRef, useState } from "react";
import s from "./PriceCompare.module.css";

const example = [["61999", "0", "0"], ["72999", "10500", "0"]];
const deals = ["पहली Deal", "दूसरी Deal"];
const labels = ["मूल दाम", "पक्की छूट", "अलग शुल्क"];
const format = new Intl.NumberFormat("en-IN");
const money = (value: number) => "₹" + format.format(value);

function rupees(raw: string) {
  const text = raw.trim().replace(/^₹\s*/, "").replace(/[०-९]/g, d => String(d.charCodeAt(0) - 2406));
  // Accept plain digits and correctly grouped Indian amounts pasted from a quote.
  if (!/^(?:\d+|\d{1,2}(?:,\d{2})*,\d{3})$/.test(text)) return null;
  const n = Number(text.replaceAll(",", ""));
  return n <= 99999999 ? n : null;
}

function calculate(values: string[]) {
  const [price, discount, fee] = values.map(rupees);
  const over = price !== null && discount !== null && discount > price;
  return {
    invalid: [price === null && values[0] !== "", discount === null || over, fee === null],
    over,
    total: price === null || discount === null || fee === null || over ? null : price - discount + fee,
  };
}

export function PriceCompare() {
  const id = useId();
  const firstPrice = useRef<HTMLInputElement>(null);
  const [offers, setOffers] = useState(example);
  const results = offers.map(calculate);
  const [a, b] = results.map(r => r.total);
  const error = results.some(r => r.over)
    ? "छूट उस Deal के मूल दाम से ज़्यादा है।"
    : results.some(r => r.invalid.some(Boolean))
      ? "हर रकम 0 से 9,99,99,999 तक पूरे रुपये में लिखिए।"
      : null;
  const message = a === null || b === null ? "दोनों दाम भरिए।"
    : a === b ? "दोनों Deals में आपको बराबर रकम देनी होगी।"
    : deals[a < b ? 0 : 1] + " में आप " + money(Math.abs(a - b)) + " बचाएँगे।";

  return (
    <section className={s.box} aria-labelledby={id + "-title"}>
      <strong id={id + "-title"} className={s.heading}>आख़िर में जेब से कितना जाएगा?</strong>
      <p>छूट से पहले दोनों जगह इसी Variant का क्या दाम बताया था? नीचे वही भरिए। छूट में उतना ही लिखिए जितना बिल पर घटेगा। Exchange और बाद में मिलने वाला Cashback अलग रखिए।</p>
      <div className={s.actions}>
        <button type="button" onClick={() => {
          setOffers(deals.map(() => ["", "0", "0"]));
          firstPrice.current?.focus();
        }}>अपने दाम भरें</button>
        <button type="button" onClick={() => setOffers(example)}>उदाहरण फिर देखें</button>
      </div>
      <table className={s.table} aria-labelledby={id + "-title"}>
        <thead><tr><th scope="col">रुपये में</th>{deals.map(name => <th scope="col" key={name}>{name}</th>)}</tr></thead>
        <tbody>
          {labels.map((label, row) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {deals.map((name, col) => (
                <td key={name}>
                  <input type="text" inputMode="numeric" autoComplete="off" spellCheck={false}
                    ref={row === 0 && col === 0 ? firstPrice : undefined}
                    aria-label={name + " — " + label + " रुपये में"}
                    aria-invalid={results[col].invalid[row]}
                    aria-describedby={results[col].invalid[row] ? id + "-result" : undefined}
                    value={offers[col][row]} onFocus={e => e.currentTarget.select()}
                    onChange={e => {
                      const value = e.currentTarget.value;
                      setOffers(old => old.map((offer, i) => i === col
                        ? offer.map((entry, j) => j === row ? value : entry) : offer));
                    }} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot><tr>
          <th scope="row">कुल ख़र्च</th>
          {results.map(({ total }, i) => <td key={deals[i]}>{total === null ? "—" : money(total)}</td>)}
        </tr></tfoot>
      </table>
      <div id={id + "-result"} role="status" aria-atomic="true" className={s.result} data-error={!!error}>
        {error ?? message}
      </div>
      <small>ये शुरुआती दाम सिर्फ़ उदाहरण हैं। आपका हिसाब इसी Page पर होता है।</small>
    </section>
  );
}
