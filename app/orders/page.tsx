import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { onlineOrderingEnabled } from '@/lib/commerce/availability';
import { OrderHistory } from '@/components/commerce/OrderHistory';
export const metadata: Metadata = { title:'मेरे orders',robots:{index:false,follow:false},alternates:{canonical:'/orders'},referrer:'no-referrer' };
export default function Page() {
  if (!onlineOrderingEnabled) redirect('/contact');
  return <OrderHistory/>;
}
