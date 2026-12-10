import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { onlineOrderingEnabled } from '@/lib/commerce/availability';
import { shoppingCatalogue } from '@/lib/commerce/catalogue';
import { ShoppingLists } from '@/components/commerce/ShoppingLists';
export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'आपका Cart', robots: { index: false, follow: false }, alternates: { canonical: '/cart' } };
export default async function Page() {
  if (!onlineOrderingEnabled) redirect('/products');
  return <ShoppingLists page="cart" catalogue={await shoppingCatalogue()}/>;
}
