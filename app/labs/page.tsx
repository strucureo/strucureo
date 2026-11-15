import type { Metadata } from 'next';
import type { LucideIcon } from 'lucide-react';
import {
    ArrowRight,
    Bot,
    CircuitBoard,
    ScanEye,
    ShieldCheck,
} from 'lucide-react';
import { FAQAccordion } from '@/components/FAQAccordion';
import { breadcrumbList, faqPageNode } from '@/lib/jsonld';
import { assertNoPlaceholders } from '@/lib/guard';
import { SiteHeader } from '@/components/shared/SiteHeader';
import { PageHero } from '@/components/shared/PageHero';
import { SplitList } from '@/components/shared/SplitList';
import { NumberedRow } from '@/components/shared/NumberedRow';
import { Section } from '@/components/shared/Section';
import { AnimatedText } from '@/components/shared/AnimatedText';
import { Contact } from '@/components/sections/Contact';
import { ProjectEvidence } from '@/components/sections/ProjectEvidence';

const SITE_URL = 'https://www.strucureo.com';

type FocusArea = {
    title: string;
    description: string;
    includes: string[];
    icon: LucideIcon;
};

const focusAreas: FocusArea[] = [
    {
        title: 'Agentic systems & evaluation',
        description:
            'Agents, tool use and orchestration built with the evaluation harness first, so behaviour is observed rather than described in a demo.',
        includes: ['Agent design', 'Tool integration', 'Evaluation harnesses', 'Failure analysis'],
        icon: Bot,
    },
    {
        title: 'Machine vision & inspection',
        description:
            'Visual inspection and defect detection, including the expert-confirmation loop that turns uncertain cases into usable labelled data.',
        includes: ['Defect detection', 'Uncertain-case routing', 'Expert confirmation', 'Candidate evaluation'],
        icon: ScanEye,
    },
    {
        title: 'Secure data & AI infrastructure',
        description:
            'Permissioned access, isolation and policy enforcement for systems that hold sensitive data, where the threat model comes before the feature.',
        includes: ['Threat modelling', 'Permission checks', 'Isolation', 'Output controls'],
        icon: ShieldCheck,
    },
    {
        title: 'Embedded & connected prototypes',
        description:
            'Embedded Linux, gateways and hardware–software interfaces, prototyped against real devices rather than simulated ones.',
        includes: ['Embedded Linux', 'Device integration', 'Gateways', 'Sensor interfaces'],
        icon: CircuitBoard,
    },
];

const graduationSteps = [
    {
        title: 'Spot the pattern',
        description:
            'Client engineering work reveals a problem that keeps repeating across projects and environments.',
    },
    {
        title: 'Research in Labs',
        description:
            'Labs explores approaches, builds a prototype, and tests it against real conditions and real constraints.',
    },
    {
        title: 'Prove the limits',
        description:
            'What works is documented with its operating limits, measured behaviour and the cases where it fails.',
    },
    {
        title: 'Graduate to Industries',
        description:
            'Only validated work is packaged into an industry product. Anything unproven stays labelled as research.',
    },
];

const faqItems = [
    {
        question: 'What is Strucureo Labs?',
        answer:
            'Strucureo Labs is the research arm of our engineering studio. It turns problems seen in client engineering work into tested prototypes, evaluated agent systems, inspection approaches and reusable modules.',
    },
    {
        question: 'How do Labs ideas become products?',
        answer:
            'Ideas graduate in four steps: spot the pattern in client work, research and prototype in Labs, document what works together with its limits, and package only validated work into Strucureo Industries products.',
    },
    {
        question: 'Can I commission Labs research?',
        answer:
            'Labs work is driven by problems seen in client projects. If your project surfaces a reusable problem, we will tell you. Labs does not take standalone research commissions — one-off needs are solved in Build.',
    },
    {
        question: 'How does Strucureo Labs pick what to research?',
        answer:
            'Labs researches problems that repeat across real engineering work. When the same need appears in several projects, it becomes a research candidate. This keeps every prototype anchored to something a client already needs solved.',
    },
    {
        question: 'How long does Labs research take?',
        answer:
            'It depends on the question the prototype has to answer. There is no standard research timeline, and a track can conclude that the approach does not work. We publish what graduates and what does not.',
    },
    {
        question: 'Can I buy a Labs prototype directly?',
        answer:
            'No. Prototypes are experiments, not products, and they ship only as part of a Build engagement or as graduated Industries packages. Labelling something a prototype is not a hedge — it means the limits are still being measured.',
    },
    {
        question: 'What does Strucureo Labs not do?',
        answer:
            'Labs does not take on standalone research commissions, chase technology for its own sake, or ship untested prototypes as products. It also does not publish accuracy, throughput or reliability figures it has not measured in the conditions it describes.',
    },
];

export const metadata: Metadata = {
    title: 'Frontier AI, Vision & Systems R&D Studio | Strucureo Labs',
    description:
        'Strucureo Labs engineers frontier AI agent evaluation, machine vision inspection, and secure systems prototypes for UAE and Singapore. Empirical limits stated.',
    keywords: [
        'Strucureo Labs',
        'frontier AI research studio',
        'AI agent evaluation',
        'machine vision research',
        'machine vision inspection UAE',
        'secure data infrastructure',
        'embedded systems prototypes',
        'engineering studio research',
        'applied R&D Singapore',
    ],
    alternates: {
        canonical: `${SITE_URL}/labs`,
    },
    openGraph: {
        title: 'Frontier AI, Vision & Systems R&D Studio | Strucureo Labs',
        description:
            'Empirical AI agent evaluation, machine vision inspection, and secure systems prototypes — with the maturity of each track stated.',
        url: `${SITE_URL}/labs`,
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

export default function LabsPage() {
    assertNoPlaceholders('labs FAQs', faqItems);
    const breadcrumbSchema = breadcrumbList([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Labs', url: `${SITE_URL}/labs` },
    ]);
    const faqSchema = faqPageNode(faqItems);
    const labsOrgSchema = {
        '@context': 'https://schema.org',
        '@type': 'ResearchOrganization',
        '@id': `${SITE_URL}/#labs`,
        name: 'Strucureo Labs',
        url: `${SITE_URL}/labs`,
        description:
            'Strucureo Labs is the research arm of Strucureo, turning repeated engineering challenges into evaluated AI agents, computer vision pipelines, and embedded prototypes.',
        parentOrganization: {
            '@type': 'Organization',
            name: 'Strucureo',
            url: SITE_URL,
        },
        areaServed: [
            { '@type': 'Country', name: 'United Arab Emirates' },
            { '@type': 'Country', name: 'Singapore' },
            { '@type': 'Country', name: 'India' },
        ],
    };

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
                dangerouslySetInnerHTML={{ __html: JSON.stringify(labsOrgSchema) }}
            />

            <SiteHeader />

            <PageHero
                eyebrow="Strucureo Labs"
                title="Strucureo Labs: research on problems that repeat"
                intro="Strucureo Labs studies the technical problems that keep coming back in client work, and turns them into tested prototypes, evaluated agent systems and reusable modules. What works returns to Build with its limits documented."
                definition="Strucureo Labs is the research arm of Strucureo, an engineering studio working with companies in the UAE, Singapore and beyond. It turns problems that repeat across client work into tested prototypes and reusable modules."
                points={[
                    { number: '01', label: 'Driven by client work' },
                    { number: '02', label: 'Tested against real conditions' },
                    { number: '03', label: 'Concepts stay labelled as concepts' },
                ]}
            />

            {/* Above-the-fold Labs Discovery CTA Bar */}
            <section className="border-y border-[#111111]/10 px-6 py-10 md:px-12 lg:px-24 bg-[#fafafa]">
                <div className="mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                    <div>
                        <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#555555] mb-2">
                            Frontier R&D & Applied Prototyping
                        </p>
                        <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                            Exploring frontier AI, vision, or embedded systems?
                        </h2>
                        <p className="text-sm md:text-base text-[#6E6E6E] mt-2 max-w-xl leading-relaxed">
                            Direct R&D discovery with our engineering team. Empirical evaluation, rigorous failure analysis, and rapid prototype validation before production rollout.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 shrink-0">
                        <a
                            href="#contact"
                            className="px-8 py-4 bg-[#111111] text-white font-bold tracking-widest text-xs uppercase hover:bg-black/80 transition-colors inline-flex items-center gap-2"
                        >
                            Explore a Prototype
                            <ArrowRight className="w-4 h-4" />
                        </a>
                        <a
                            href="https://wa.me/919344275731?text=Hi%20Strucureo%20team,%20I%20would%20like%20to%20discuss%20a%20Labs%20research%20or%20prototype%20project."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-4 border border-[#111111] text-[#111111] font-bold tracking-widest text-xs uppercase hover:bg-[#111111] hover:text-white transition-colors inline-flex items-center gap-2"
                        >
                            WhatsApp Engineering
                        </a>
                    </div>
                </div>
                <div className="mt-8 pt-6 border-t border-[#111111]/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono text-[#555555]">
                    <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
                        <span>Empirical evaluation harnesses</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
                        <span>Real-world stress & failure tests</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
                        <span>Maturity limits clearly documented</span>
                    </div>
                </div>
            </section>

            <SplitList
                eyebrow="What Labs Researches"
                title="Research tracks"
                intro="Four tracks, all fed by problems seen in client engineering work."
            >
                {focusAreas.map((area, index) => (
                    <NumberedRow
                        key={area.title}
                        index={index}
                        icon={<area.icon className="w-12 h-12 text-[#111111]" />}
                        title={area.title}
                        desc={area.description}
                        extra={
                            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <p className="leading-relaxed text-[#6E6E6E]">
                                    {area.includes.join(' · ')}
                                </p>
                                <a
                                    href="#contact"
                                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest font-bold text-[#111111] hover:opacity-60 transition-opacity shrink-0"
                                >
                                    Inquire on this track <ArrowRight className="w-3.5 h-3.5" />
                                </a>
                            </div>
                        }
                    />
                ))}
            </SplitList>

            <Section className="bg-[#f9f9f9]">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    <div className="relative">
                        <div className="relative z-10">
                            <AnimatedText text="Graduation" className="text-xs uppercase tracking-[0.2em] mb-6 block opacity-50" />
                            <AnimatedText
                                text="How ideas graduate to products."
                                className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-6"
                            />
                            <AnimatedText
                                text="Not every experiment survives. Only work proven against real conditions moves toward Strucureo Industries packaging."
                                className="text-xl md:text-2xl font-light text-[#6E6E6E] leading-relaxed mb-8 max-w-md"
                                delay={0.2}
                            />
                        </div>
                    </div>

                    <div className="border-t border-[#111111]/10">
                        {graduationSteps.map((step, index) => (
                            <NumberedRow
                                key={step.title}
                                index={index}
                                size="sm"
                                title={step.title}
                                desc={step.description}
                            />
                        ))}
                    </div>
                </div>
            </Section>

            <ProjectEvidence />

            <section className="border-t border-[#111111]/10 px-6 py-20 md:px-12 lg:px-24">
                <div className="mx-auto max-w-3xl">
                    <p className="mb-4 text-xs uppercase tracking-[0.2em] opacity-40">
                        FAQ
                    </p>
                    <h2 className="mb-8 text-4xl font-bold tracking-tighter md:text-6xl">
                        Common questions about Labs.
                    </h2>
                    <FAQAccordion items={faqItems} />
                </div>
            </section>

            <Contact />
        </main>
    );
}
