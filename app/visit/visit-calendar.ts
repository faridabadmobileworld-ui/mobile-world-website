import type { Shop } from "@/data/shop";

type Hours = Shop["openingHours"];
type Closure = Shop["monthlyClosure"];

const minute = 60_000;
const day = 1440 * minute;
const ist = 330 * minute;
const duration = 30 * minute;
const week = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const labels = ["रवि", "सोम", "मंगल", "बुध", "गुरु", "शुक्र", "शनि"];
const months = ["जनवरी","फ़रवरी","मार्च","अप्रैल","मई","जून","जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर"];

function minutes(time: string) {
  const [hours, mins] = time.split(":").map(Number);
  return hours * 60 + mins;
}

export function clock(instant: number) {
  const local = new Date(instant + ist);
  const h = local.getUTCHours();
  return `${h % 12 || 12}:${String(local.getUTCMinutes()).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}

// India is UTC+05:30 year-round. Keep every calendar calculation independent of browser locale.
// Two extra days cover a closed final date at the far edge of the seven-day picker.
export function visitDays(now: number, hours: Hours, closure: Closure) {
  const start = Math.floor((now + ist) / day) * day;
  return Array.from({length: 9}, (_, index) => {
    const date = new Date(start + index * day);
    const midnight = date.getTime() - ist;
    const weekday = date.getUTCDay();
    const number = date.getUTCDate();
    const last = closure === "last-calendar-date" && new Date(date.getTime() + day).getUTCDate() === 1;
    const row = hours.find(h => h.day === week[weekday]);
    const open = midnight + minutes(row?.opens ?? "00:00") * minute;
    const close = midnight + minutes(row?.closes ?? "00:00") * minute;
    const working = !last && Number.isFinite(open) && Number.isFinite(close) && close > open;
    const slots: number[] = [];
    if (working) {
      for (let t = open; t + duration <= close; t += duration) {
        if (t > now) slots.push(t);
      }
    }
    return {
      key: date.toISOString().slice(0,10), number, weekday: labels[weekday],
      label: `${number} ${months[date.getUTCMonth()]}`, slots, open, close, working, last,
      today: index === 0, ended: working && now >= close, active: working && now >= open && now < close,
    };
  });
}

const utc = (t: number) => new Date(t).toISOString().replace(/[-:]/g,"").slice(0,15) + "Z";
const escapeText = (value: string) => value.replace(/[\\;,]/g,"\\$&").replace(/\r\n|\r|\n/g,"\\n");

// Fold iCalendar content lines at 75 octets without cutting a Devanagari code point.
function fold(line: string) {
  const encoder = new TextEncoder();
  let result = "", length = 0;
  for (const character of line) {
    const bytes = encoder.encode(character).length;
    if (length + bytes > 75) { result += "\r\n "; length = 1; }
    result += character;
    length += bytes;
  }
  return result;
}

export function visitFile(start: number, now: number, store: string, address: string, maps: string) {
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Store Visit//IN", "BEGIN:VEVENT",
    "UID:store-visit-" + utc(start) + "@mobileworldfaridabad.com",
    "DTSTAMP:" + utc(now), "DTSTART:" + utc(start), "DTEND:" + utc(start + duration),
    "SUMMARY:" + escapeText(store + " की Visit"),
    "LOCATION:" + escapeText(address),
    "DESCRIPTION:" + escapeText("आपका निजी प्लान। दुकान में कोई booking नहीं हुई है।\n" + maps),
    "END:VEVENT", "END:VCALENDAR", "",
  ].map(fold).join("\r\n");
}
