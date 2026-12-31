import Link from 'next/link';
import { withSocialMetadata } from '@/lib/page-metadata';
import { phoneSearchRows } from '@/lib/catalog/public-search';
import { publicPhoneGuides } from '@/lib/catalog/guides';
import { initialFilters,explorerPath,shelfItem } from './explore';
import { Explorer } from './Explorer';
import s from './explorer.module.css';

export const metadata = withSocialMetadata({
  title:'Phone Explorer · Camera, Battery और Size से Phone चुनें',
  description:'Mobile World Faridabad में Phone की India specifications देखिए। Brand, RAM और Storage से models छाँटिए और दो या तीन Phones की तुलना कीजिए।',
  alternates:{canonical:'/phones'},
});

export default async function Phones({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) {
  const released = publicPhoneGuides();
  const items = released.map(shelfItem);
  const initial=initialFilters(items,await searchParams);
  return <div className={s.explorer} data-motion="off">
    <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/products/smartphones">Mobiles</Link> / <span aria-current="page">Phone Explorer</span></nav>
    <Explorer items={items} rows={phoneSearchRows(released)} initial={initial} key={explorerPath(initial)}/>
  </div>;
}
