import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { privacy } from '@/lib/content';

export const metadata: Metadata = {
    title: privacy.titleTag,
    description: privacy.intro,
    alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
    return <LegalPage doc={privacy} />;
}
