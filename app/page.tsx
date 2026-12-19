import { redirect } from 'next/navigation';

/** The site has no legal index; the privacy policy is the entry point. */
export default function Home() {
    redirect('/privacy');
}
