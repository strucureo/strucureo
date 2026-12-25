import type { Metadata } from 'next';
import { FAQAccordion } from '@/components/FAQAccordion';
import { breadcrumbList, faqPageNode } from '@/lib/jsonld';
import { SiteHeader } from '@/components/shared/SiteHeader';
import { PageHero } from '@/components/shared/PageHero';
import { Section } from '@/components/shared/Section';
import { Contact } from '@/components/sections/Contact';

const SITE_URL = 'https://www.strucureo.com';

type FAQItem = {
    question: string;
    answer: string;
};

export const faqs: FAQItem[] = [
    {
        question: 'What does Strucureo Build offer?',
        answer:
            'Strucureo Build is our client engineering arm. We work across six capability areas: Product & Systems Engineering, Software & Infrastructure Engineering, AI & Agentic Systems Engineering, Embedded & Connected Systems, Machine Vision & Inspection, and Secure Data & AI Infrastructure.',
    },
    {
        question: 'How long does an engineering engagement take?',
        answer:
            'There is no fixed timeline before discovery. Each engagement follows five stages: Discovery, Feasibility, Prototype, Pilot, and Production & Support. Any stage can conclude early if the evidence does not justify continuing.',
    },
    {
        question: 'Who is the founder of Strucureo?',
        answer:
            'Strucureo was founded on February 26, 2026, by Nagaratinam S, who leads the company as Managing Director.',
    },
    {
        question: 'Where does Strucureo work?',
        answer:
            'We operate as a remote engineering studio focused on high-trust enterprise and industrial engagements in the UAE and Singapore, with other markets (including India) handled case by case. We do not claim a local office in either market.',
    },
    {
        question: 'What technologies does Strucureo use?',
        answer:
            'We select the stack from the problem rather than the reverse. Our work spans Rust and embedded Linux, TypeScript and Next.js, Python services, relational and vector data stores, machine vision pipelines, and agent tooling built on the Model Context Protocol. A stack list is not a capability claim; the engagement scope is.',
    },
    {
        question: 'What is the Strucureo engagement path?',
        answer:
            'We follow five evidence-based stages: (1) Discovery — map the problem, current equipment or software environment, and constraints. (2) Feasibility — test the assumptions that decide whether the approach can work. (3) Prototype — bounded build against real conditions. (4) Pilot — limited deployment with defined measurements. (5) Production & Support — handover, operating limits, and ongoing support.',
    },
    {
        question: 'Do you build hardware as well as software?',
        answer:
            'Where the problem crosses the hardware–software boundary, yes. Embedded Linux, device integration, gateways, and sensor or bus interfaces sit alongside our software and AI engineering. Hardware procurement, certification, and field service are agreed per engagement rather than assumed.',
    },
    {
        question: 'Does Strucureo work with enterprises and industrial teams in the UAE and Singapore?',
        answer:
            'Yes. Our primary focus is enterprise and industrial engagements in the UAE (Dubai, Abu Dhabi) and Singapore. We work remotely with overlapping business hours and direct engineer-to-engineer communication.',
    },
    {
        question: 'How is an engagement priced?',
        answer:
            'Each engagement is scoped and priced on its own work. Discovery and feasibility come first, and the scope of each subsequent stage is agreed before build begins, so cost is known up front. We do not carry a website-project price floor into engineering work.',
    },
    {
        question: 'What is Strucureo?',
        answer:
            'Strucureo is an engineering studio for embedded and physical-world AI, production agentic operations, and secure systems. The name comes from "structured" plus "creative": we bring structure to complex technical problems and creativity to how we solve them. Systems carry the repeatable work; people bring judgement and new ideas. Strucureo has three arms: Build, Labs, and Industries.',
    },
    {
        question: 'What kind of problems does Strucureo take on?',
        answer:
            'Problems where the cause is not obvious from the outside — a device that will not integrate cleanly, an inspection step that depends on human judgement, an AI workflow nobody can measure, or a platform that breaks under load. If the problem is simply a brochure website or commodity template, we are not the right studio for it.',
    },
    {
        question: 'How does AI fit with human work at Strucureo?',
        answer:
            'Repeatable work belongs to systems. New ideas and high-stakes decisions stay with people. We engineer bounded, observable agentic and vision workflows with human review where uncertainty matters.',
    },
    {
        question: 'Is Strucureo a structural or civil engineering firm?',
        answer:
            'No. Strucureo is a software, AI, and embedded systems engineering studio — not a structural or civil engineering firm.',
    },
    {
        question: 'What is the Strucureo community?',
        answer:
            'We are starting a community around one idea: AI and systems carry repeatable work, and new ideas come from people. Tell us what you are working on through the contact form.',
    },
    {
        question: 'What happens after handover?',
        answer:
            'Every production handover includes documented interfaces, operating limits, and an agreed support path. Post-handover iteration and monitoring are scoped to the system you actually operate.',
    },
];

const faqSchema = faqPageNode(faqs);

const breadcrumbSchema = breadcrumbList([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'FAQ', url: `${SITE_URL}/faq` },
]);

export const metadata: Metadata = {
    title: 'Strucureo FAQ: Capabilities, Engagement Path & Pricing',
    description: 'Frequently asked questions about Strucureo, an engineering studio for embedded and physical-world AI, production agentic operations, and secure systems.',
    alternates: {
        canonical: `${SITE_URL}/faq`,
    },
    openGraph: {
        title: 'Strucureo FAQ: Capabilities, Engagement Path & Pricing',
        description: 'Frequently asked questions about working with Strucureo across Build, Labs, and Industries in the UAE and Singapore.',
        url: `${SITE_URL}/faq`,
        siteName: 'Strucureo',
        type: 'website',
        images: [
            {
                url: 'https://www.strucureo.com/opengraph-image.png',
                width: 1200,
                height: 630,
                alt: 'Strucureo Engineering Studio'
            }
        ]
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Strucureo FAQ: Capabilities, Engagement Path & Pricing',
        description: 'Frequently asked questions about working with Strucureo across Build, Labs, and Industries.',
    },
};

export default function FAQPage() {
    return (
        <main className="min-h-screen bg-white text-[#111111] selection:bg-[#111111] selection:text-white">
            {/* FAQPage + Breadcrumb JSON-LD */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(faqSchema),
                }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(breadcrumbSchema),
                }}
            />

            <SiteHeader />

            <PageHero
                eyebrow="FAQ"
                title="Questions and answers."
                intro="How Strucureo scopes, engineers, and supports embedded AI, agentic operations, and secure systems."
                definition="Answers about working with Strucureo, an engineering studio for embedded and physical-world AI, production agentic operations, and secure systems, focused on the UAE and Singapore."
            />

            <Section>
                <div className="mx-auto max-w-3xl">
                    <FAQAccordion items={faqs} className="mt-0" questionTag="h2" />
                </div>
            </Section>

            <Contact />
        </main>
    );
}
