// This checks customer-facing copy. Private fields and price lookup tables
// are excluded separately, before creating any public DTO or client props.
const currencyBefore = /(?:[₹₨$€£]|\b(?:INR|Rs\.?|Rupees?|USD)|रुपये|रुपए|रु\.?)\s*[:.=-]*\s*\d/i;
const currencyAfter = /\d\s*(?:[₹₨$€£]|INR\b|Rs\b|Rupees?\b|USD\b|रुप[यए]|रू\.?|रु\.?|\/-)/i;
const labelled = /(?:\b(?:price|priced|mrp|mop|msrp|cost|budget|selling for|starting at|starts at)\b|कीमत|क़ीमत|दाम|मूल्य|प्राइस)\s*(?:is|range|at|of|from|तक|सिर्फ़?|है)?\s*[:=–—-]*\s*\d/i;
const units = /^\s*(?:[,:]\d|mAh|Ah|W(?:h)?|kWh|GB|MB|TB|[km]?Hz|nits?|px|pixels?|[×x]|fps|mm|cm|m|cycles?|hours?|rpm|MP|Mbps|kbps|cd\/m2|%)(?![A-Za-z])/i;

export function containsPublicPrice(text: string): boolean {
  const value = text.normalize('NFKC')
    .replace(/[०-९]/g, digit => String(digit.charCodeAt(0) - 0x966))
    .replace(/[\u200b-\u200f\ufeff]/g, '')
    .replace(/&(?:#0*8377|#x0*20b9|rupee);/gi, '₹')
    .replace(/&nbsp;|<\/?[a-z][^>]{0,160}>/gi, ' ')
    .replace(/\s+/g, ' ').trim();
  if (currencyBefore.test(value) || currencyAfter.test(value) || labelled.test(value)) return true;
  // Handle standalone retail figures in captions, including "A56 38999".
  // Exclude phone numbers and avoid interpreting PIN codes or file IDs as offers.
  const copy = value.replace(/(?:\+?91[ -]?)?[6-9]\d{4}[ -]?\d{5}\b/g, ' ');
  const retail = /(?:^|\s)(?:\d{5}|\d{2,4}(?:99|90|95|49))(?=$|[\s!?.,।])/g;
  for (const match of copy.matchAll(retail)) {
    if (!units.test(copy.slice(match.index + match[0].length))) return true;
  }
  // Include Indian grouping (1,29,999). Technical figures like 10,000 mAh,
  // 2,400 x 1,080 pixels and 5,000,000:1 are legitimate phone specifications.
  const amounts = /(?:^|[^\d,])\d{1,3}(?:,\d{2,3})*,\d{3}(?!\d)|(?:\bonly\b|@|सिर्फ़?)\s*\d{4,7}(?!\d)/gi;
  for (const match of value.matchAll(amounts)) {
    if (!units.test(value.slice(match.index + match[0].length))) return true;
  }
  return false;
}
