import type { Metadata } from 'next';
import FAQSection, { faqs } from '../components/FAQSection';
import JsonLd from '../components/JsonLd';
import { getFaqSchema, getBreadcrumbSchema } from '@/lib/schemas';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildPageMetadata({
    title: 'Frequently Asked Questions: Hours, VIP Tables & Valet',
    description:
        'Quick answers about visiting Reset HTX in Midtown Houston: weekly hours, Wednesday Patio Hours, $275 and $200 VIP section minimums, $15 door valet, 21+ ID rules, and dress code.',
    path: '/faq',
});

export default function FAQPage() {
    return (
        <main className="min-h-screen bg-black pt-32 pb-20">
            <JsonLd
                schema={[
                    getFaqSchema(faqs, '/faq'),
                    getBreadcrumbSchema([{ name: 'FAQ', path: '/faq' }]),
                ]}
            />
            <FAQSection headingAs="h1" />
        </main>
    );
}
