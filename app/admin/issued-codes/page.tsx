import type { Metadata } from 'next';
import { adminSnapshot } from '../../spin-admin-actions';
import { SpinAdmin } from '../spin/SpinAdmin';
import '../spin/admin.css';
export const metadata: Metadata = { title: 'पहले जारी कूपन · Private records', robots: { index: false, follow: false }, referrer: 'no-referrer' };
export const dynamic = 'force-dynamic';
export default async function IssuedCodesPage() { return <SpinAdmin initial={await adminSnapshot()}/>; }
