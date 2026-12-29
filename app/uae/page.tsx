import type { Metadata } from 'next';
import { Building2, Globe, ShieldCheck, Layers, Bot, CircuitBoard, ScanEye } from 'lucide-react';
import { FAQAccordion } from '@/components/FAQAccordion';
import { SiteHeader } from '@/components/shared/SiteHeader';
import { PageHero } from '@/components/shared/PageHero';
import { NumberedRow } from '@/components/shared/NumberedRow';
import { Section } from '@/components/shared/Section';
import { SplitList } from '@/components/shared/SplitList';
import { Contact } from '@/components/sections/Contact';
import { breadcrumbList, faqPageNode, buildServiceNodes } from '@/lib/jsonld';
import { assertNoPlaceholders } from '@/lib/guard';

const SITE_URL = 'https://www.strucureo.com';

const uaeCapabilities = [
    {
        title: 'Embedded & Connected Systems',
        description:
            'Embedded Linux, device integration, gateways, and hardware–software boundaries for industrial and operational environments across the Emirates.',
        includes: [
            'Embedded Linux & firmware interfaces',
            'Industrial gateways & telemetry pipelines',
            'Sensor and field-bus integration',
            'Hardware–software boundary engineering',
        ],
        icon: CircuitBoard,
    },
    {
        title: 'AI & Agent Systems',
        description:
            'Bounded AI agents, orchestration, and tool integrations built with evaluation harnesses so operational behaviour is observed, measurable, and reviewable.',
        includes: [
            'Agent design & tool integration',
            'Workflow orchestration with human escalation',
            'Evaluation harnesses & failure analysis',
            'Auditable execution logs',
        ],
        icon: Bot,
    },
    {
        title: 'Machine Vision',
        description:
            'Visual inspection and defect detection pipelines paired with uncertain-case routing and expert confirmation loops.',
        includes: [
            'Visual inspection workflows',
            'Defect detection & candidate evaluation',
            'Uncertain-case routing to experts',
            'Controlled line deployment',
        ],
        icon: ScanEye,
    },
    {
        title: 'Secure Infrastructure',
        description:
            'Permissioned data access, isolation, policy enforcement, backends, and APIs designed for enterprise reliability and sensitive workloads.',
        includes: [
            'Threat modelling & isolation',
            'Permissioned access & policy enforcement',
            'Backends, APIs & platform architecture',
            'Documented operating limits & handover',
        ],
        icon: Layers,
    },
];

const faqItems = [
    {
        question: 'Does Strucureo work with enterprises and industrial teams in the UAE?',
        answer: 'Yes. We work with UAE companies remotely as part of our worldwide practice. Strucureo is a remote engineering studio working with clients worldwide, across North America, Europe, the Middle East and APAC. We collaborate with overlapping Gulf Standard Time (GST) hours and do not claim a local office in the UAE.',
    },
    {
        question: 'How are UAE engagements scoped and priced?',
        answer: 'Each engagement is scoped and priced on its own engineering work after discovery and feasibility. We agree stage boundaries and deliverables in AED or USD before build begins, with no surprise overruns and no website-project price floors.',
    },
    {
        question: 'Do you handle both hardware and software integration?',
        answer: 'Where the problem crosses the hardware–software boundary, yes. Embedded Linux, gateways, and device interfaces sit alongside our software and AI engineering. Procurement, certification, and on-site installation are agreed explicitly per engagement.',
    },
    {
        question: 'How long does an engagement take?',
        answer: 'We do not quote fixed timelines before discovery. Engagements move through Discovery, Feasibility, Prototype, Pilot, and Production & Support — and can stop at any stage if the evidence does not justify continuing.',
    },
    {
        question: 'How do you handle security, data residency, and IP?',
        answer: 'Security architecture, permission boundaries, and data residency requirements are defined during discovery and written into the MSA/SOW. Upon full payment, custom client IP transfers as specified in the agreement.',
    },
    {
        question: 'Do you only work with companies in Dubai?',
        answer: 'No. We support enterprise and industrial teams across Dubai, Abu Dhabi, Sharjah, and the wider Emirates remotely with direct engineer-to-engineer communication.',
    },
];

const breadcrumbSchema = breadcrumbList([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'UAE', url: `${SITE_URL}/uae` },
]);

const faqSchema = faqPageNode(faqItems);

const serviceSchema = {
    '@context': 'https://schema.org',
    '@graph': buildServiceNodes(
        uaeCapabilities.map((cap) => ({
            name: cap.title,
            description: cap.description,
        }))
    ),
};

export const metadata: Metadata = {
    title: 'Embedded AI, Agentic Operations & Secure Systems in the UAE | Strucureo',
    description:
        'We work with UAE companies remotely as part of our worldwide practice. Strucureo is a remote engineering studio working with clients worldwide, across North America, Europe, the Middle East and APAC.',
    keywords: [
        'engineering studio UAE',
        'embedded systems engineering Dubai',
        'physical-world AI UAE',
        'production agentic operations Dubai',
        'machine vision inspection UAE',
        'secure AI infrastructure UAE',
        'systems engineering Abu Dhabi',
    ],
    alternates: {
        canonical: `${SITE_URL}/uae`,
    },
    openGraph: {
        title: 'Embedded AI, Agentic Operations & Secure Systems in the UAE | Strucureo',
        description:
            'We work with UAE companies remotely as part of our worldwide practice across embedded systems, AI & Agent Systems, Machine Vision, and Secure Infrastructure.',
        url: `${SITE_URL}/uae`,
        siteName: 'Strucureo',
        type: 'website',
        images: [
            {
                url: 'https://www.strucureo.com/opengraph-image.png',
                width: 1200,
                height: 630,
                alt: 'Strucureo Engineering Studio UAE'
            }
        ]
    },
};

export default function UAEPage() {
    assertNoPlaceholders('uae FAQs', faqItems);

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
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
            />

            <SiteHeader />

            <PageHero
                eyebrow="United Arab Emirates"
                title="Embedded AI, agentic operations, and secure systems for the UAE"
                intro="Strucureo works remotely with enterprise and industrial teams across Dubai, Abu Dhabi, and the wider Emirates — engineering hardware–software systems, evaluated AI agents, machine vision pipelines, and secure infrastructure."
                definition="We work with UAE companies remotely as part of our worldwide practice. Strucureo is a remote engineering studio working with clients worldwide, across North America, Europe, the Middle East and APAC. We do not claim a local office in the UAE; every engagement begins with discovery and feasibility before build."
                points={[
                    { number: '01', label: 'Discovery & feasibility before build' },
                    { number: '02', label: 'Gulf Standard Time (GST) overlap' },
                    { number: '03', label: 'Embedded, AI & secure systems' },
                    { number: '04', label: 'Scoped in AED or USD per stage' },
                ]}
            />

            <SplitList
                eyebrow="Capabilities for the UAE"
                title="Engineered for high-trust operations"
                intro="Capabilities describe the engineering scope we take on across Build, Labs, and Industries — not a commodity product catalogue."
            >
                {uaeCapabilities.map((capability, index) => (
                    <NumberedRow
                        key={capability.title}
                        index={index}
                        titleTag="h2"
                        icon={<capability.icon className="w-12 h-12 text-[#111111]" />}
                        title={capability.title}
                        desc={capability.description}
                        extra={
                            <p className="mt-6 leading-relaxed text-[#6E6E6E]">
                                {capability.includes.join(' · ')}
                            </p>
                        }
                    />
                ))}
            </SplitList>

            <Section className="bg-[#f9f9f9]">
                {[
                    {
                        icon: Building2,
                        title: 'Enterprise & Industrial Focus',
                        desc: 'Remote collaboration with engineering, operations, and product leaders across Dubai, Abu Dhabi, DIFC, and ADGM during Gulf business hours.',
                    },
                    {
                        icon: Globe,
                        title: 'Stage-Gated Scoping',
                        desc: 'Clear AED or USD agreements for each stage — discovery, feasibility, prototype, pilot, and production — with no open-ended commitments.',
                    },
                    {
                        icon: ShieldCheck,
                        title: 'Security & Handover Discipline',
                        desc: 'Permissioned access, threat modelling, documented operating limits, and full IP handover written into every Statement of Work.',
                    },
                ].map((feature, index) => (
                    <NumberedRow
                        key={feature.title}
                        index={index}
                        titleTag="h3"
                        icon={<feature.icon className="w-12 h-12 text-[#111111]" />}
                        title={feature.title}
                        desc={feature.desc}
                    />
                ))}
            </Section>

            <section className="px-6 py-20 md:px-12 lg:px-24">
                <div className="mx-auto max-w-3xl">
                    <p className="mb-4 text-xs uppercase tracking-[0.2em] opacity-40">
                        UAE FAQ
                    </p>
                    <h2 className="mb-8 text-4xl font-bold tracking-tighter md:text-6xl">
                        Common questions from UAE teams.
                    </h2>
                    <FAQAccordion items={faqItems} />
                </div>
            </section>

            <Contact />
        </main>
    );
}
