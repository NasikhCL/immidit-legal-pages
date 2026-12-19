import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { terms } from '@/lib/content';

export const metadata: Metadata = {
    title: terms.titleTag,
    description: terms.intro,
    alternates: { canonical: '/terms' },
};

export default function TermsPage() {
    return <LegalPage doc={terms} />;
}
