import type { Metadata } from 'next';
import { Building2, Globe, ShieldCheck } from 'lucide-react';
import { FAQAccordion } from '@/components/FAQAccordion';
import { SiteHeader } from '@/components/shared/SiteHeader';
import { PageHero } from '@/components/shared/PageHero';
import { NumberedRow } from '@/components/shared/NumberedRow';
import { Section } from '@/components/shared/Section';
import { Contact } from '@/components/sections/Contact';
import { breadcrumbList, faqPageNode } from '@/lib/jsonld';
import { assertNoPlaceholders } from '@/lib/guard';

const SITE_URL = 'https://www.strucureo.com';

const faqItems = [
    {
        question: 'Does Strucureo take on engineering engagements in India?',
        answer: 'Our primary acquisition focus is the UAE and Singapore, and we take on selected enterprise and industrial engineering engagements in India case by case through our remote studio.',
    },
    {
        question: 'How are engagements in India scoped and priced?',
        answer: 'Every engagement is scoped and priced on its own engineering work after discovery and feasibility. Stage scopes are agreed before build begins, with no website-project price floors.',
    },
    {
        question: 'What kind of systems does Strucureo Build engineer?',
        answer: 'Across Build, we engineer Product & Systems Engineering, Software & Infrastructure Engineering, AI & Agentic Systems Engineering, Embedded & Connected Systems, Machine Vision & Inspection, and Secure Data & AI Infrastructure.',
    },
    {
        question: 'How long does an engagement take?',
        answer: 'We do not quote fixed timelines before discovery. Work moves through Discovery, Feasibility, Prototype, Pilot, and Production & Support — stopping early if the evidence does not support continuing.',
    },
    {
        question: 'Do you build commodity websites or off-the-shelf software packages?',
        answer: 'No. We do not offer brochure websites, template packages, or generic off-the-shelf software. We take on technical problems that require root-cause engineering across hardware, software, AI, and secure infrastructure.',
    },
    {
        question: 'How do we start a technical discussion?',
        answer: 'Share the problem, your current equipment or software environment, operational constraints, and target outcome via the contact form or write to support@strucureo.com.',
    },
];

const breadcrumbSchema = breadcrumbList([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'India', url: `${SITE_URL}/india` },
]);

const faqSchema = faqPageNode(faqItems);

export const metadata: Metadata = {
    title: 'Embedded AI, Agentic Operations & Secure Systems | India | Strucureo',
    description: 'Strucureo is a remote engineering studio for embedded and physical-world AI, production agentic operations, and secure systems. Primary focus: UAE and Singapore; India case by case.',
    keywords: [
        'engineering studio India',
        'embedded systems engineering India',
        'physical-world AI India',
        'production agentic operations',
        'machine vision inspection India',
        'secure AI infrastructure',
    ],
    alternates: {
        canonical: `${SITE_URL}/india`,
    },
    openGraph: {
        title: 'Embedded AI, Agentic Operations & Secure Systems | India | Strucureo',
        description: 'Remote engineering studio for embedded AI, agentic operations, and secure systems. Primary focus: UAE and Singapore; selected India engagements case by case.',
        url: `${SITE_URL}/india`,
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
};

export default function IndiaPage() {
    assertNoPlaceholders('india FAQs', faqItems);

    return (
        <main className="min-h-screen bg-white text-[#111111] selection:bg-[#111111] selection:text-white">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            <SiteHeader />

            <PageHero
                eyebrow="India"
                title="Systems engineering for selected engagements in India"
                intro="Strucureo is an engineering studio for embedded and physical-world AI, production agentic operations, and secure systems. While our primary acquisition focus is the UAE and Singapore, we take on enterprise and industrial engagements in India case by case."
                definition="Strucureo operates remotely across Build, Labs, and Industries. Every engagement begins with discovery and feasibility before committing to build."
            />

            <Section>
                {[
                    {
                        icon: Building2,
                        title: 'Case-by-Case Industrial Focus',
                        desc: 'We take on complex systems problems involving hardware–software integration, machine vision, evaluated agents, and secure infrastructure.',
                    },
                    {
                        icon: Globe,
                        title: 'Stage-Gated Scoping',
                        desc: 'Each stage — discovery, feasibility, prototype, pilot, and production — is scoped and priced on its own engineering work before build begins.',
                    },
                    {
                        icon: ShieldCheck,
                        title: 'Security & Handover Discipline',
                        desc: 'Threat modelling, permissioned access, documented operating limits, and clear IP handover terms written into every agreement.',
                    },
                ].map((feature, index) => (
                    <NumberedRow
                        key={feature.title}
                        index={index}
                        titleTag="h2"
                        icon={<feature.icon className="w-12 h-12 text-[#111111]" />}
                        title={feature.title}
                        desc={feature.desc}
                    />
                ))}
            </Section>

            <section className="px-6 py-20 md:px-12 lg:px-24 bg-[#f9f9f9]">
                <div className="mx-auto max-w-3xl">
                    <p className="mb-4 text-xs uppercase tracking-[0.2em] opacity-40">
                        India FAQ
                    </p>
                    <h2 className="mb-8 text-4xl font-bold tracking-tighter md:text-6xl">
                        Common questions from teams in India.
                    </h2>
                    <FAQAccordion items={faqItems} />
                </div>
            </section>

            <Contact />
        </main>
    );
}
