import type { Metadata } from 'next';
import Link from 'next/link';
import { MotionHeading } from '@/components/MotionHeading';
import { ComparisonPanel } from '@/components/commerce/ComparisonPanel';
import { loadComparison } from '@/lib/compare/server';

export const metadata:Metadata = {
  title:'Phones और appliances की तुलना करें',
  alternates:{canonical:'/compare'},robots:{index:false,follow:true},
};

export default async function Compare({searchParams}:{searchParams:Promise<Record<string,string | string[] | undefined>>}) {
  const params = await searchParams;
  const data = await loadComparison(params);
  return <div className="wrap ec-page cm-page">
    <nav className="ec-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/products">Products</Link> / Compare</nav>
    <MotionHeading as="h1">Products की तुलना करें</MotionHeading>
    <ComparisonPanel initial={data} key={JSON.stringify(params)}/>
  </div>;
}
