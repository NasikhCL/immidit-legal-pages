import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { refund } from '@/lib/content';

export const metadata: Metadata = {
    title: refund.titleTag,
    description: refund.intro,
    alternates: { canonical: '/refund' },
};

export default function RefundPage() {
    return <LegalPage doc={refund} />;
}
