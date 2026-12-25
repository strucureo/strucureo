import { Metadata } from 'next';
import { SiteHeader } from '@/components/shared/SiteHeader';
import { Contact } from '@/components/sections/Contact';
import { AnimatedText } from '@/components/shared/AnimatedText';
import { Section } from '@/components/shared/Section';

export const metadata: Metadata = {
    title: 'How Strucureo Works: Discovery to Production',
    description: 'How Strucureo engineers embedded AI, agentic operations, and secure systems: discovery, feasibility, prototype, pilot, and production with agreed operating limits.',
    alternates: { canonical: 'https://www.strucureo.com/approach' },
    openGraph: {
        title: 'How Strucureo Works: Discovery to Production',
        description: 'Discovery, feasibility, prototype, pilot, and production — an evidence-based engineering path where every stage earns the next.',
        url: 'https://www.strucureo.com/approach',
        siteName: 'Strucureo',
        type: 'website',
    },
};

const steps = [
    {
        n: '01',
        title: 'Discovery',
        body: 'We map the root technical problem, your current equipment or software environment, operational constraints, and what a working outcome requires before any build is scoped.',
    },
    {
        n: '02',
        title: 'Feasibility',
        body: 'We test the assumptions that decide whether the approach can work at all, compare practical options with their trade-offs, and say so plainly when an approach will not hold.',
    },
    {
        n: '03',
        title: 'Prototype',
        body: 'A bounded build against real conditions, with the parts that remain unknown labelled as unknown rather than hidden behind a demo.',
    },
    {
        n: '04',
        title: 'Pilot',
        body: 'Limited deployment with defined measurements, so the decision to scale into production is based on observed behaviour rather than optimism.',
    },
    {
        n: '05',
        title: 'Production & Support',
        body: 'Engineering, handover, documented interfaces, written operating limits, and ongoing support for the system that survives the pilot.',
    },
];

export default function ApproachPage() {
    return (
        <main className="min-h-screen bg-white text-[#111111]">
            <SiteHeader />
            <Section className="bg-white">
                <div className="px-6 md:px-12 lg:px-24 py-16 md:py-24 max-w-4xl">
                    <AnimatedText text="How we work" className="text-xs uppercase tracking-[0.2em] mb-6 block opacity-50" />
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">
                        From unclear technical problem to a supported system
                    </h1>
                    <p className="text-xl md:text-2xl font-light text-[#6E6E6E] leading-relaxed mb-16">
                        Strucureo runs an evidence-based engagement path in five stages:
                        discovery, feasibility, prototype, pilot, and production support.
                        Each stage earns the next, and scope is agreed before build starts.
                    </p>

                    <div className="space-y-12">
                        {steps.map((step) => (
                            <div key={step.n} className="border-t border-[#111111]/10 pt-6">
                                <div className="flex items-baseline gap-4 mb-3">
                                    <span className="font-mono text-xs uppercase tracking-widest opacity-40">{step.n}</span>
                                    <h2 className="text-2xl md:text-3xl font-bold">{step.title}</h2>
                                </div>
                                <p className="text-lg text-[#6E6E6E] leading-relaxed max-w-2xl">{step.body}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-20 border-t border-[#111111]/10 pt-10">
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-6">
                            How to decide what to automate first
                        </h2>
                        <p className="text-lg text-[#6E6E6E] leading-relaxed max-w-2xl mb-4">
                            Start with work that is repeated, follows measurable rules, and
                            creates operational bottlenecks every week. Define the failure
                            modes before automating; keep people on the decisions, the
                            exceptions, and the new ideas.
                        </p>
                    </div>

                    <div className="mt-12 border-t border-[#111111]/10 pt-10">
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-6">
                            Where AI helps, and where people decide
                        </h2>
                        <p className="text-lg text-[#6E6E6E] leading-relaxed max-w-2xl">
                            Bounded systems, agents, and vision models carry repeatable
                            steps where behaviour can be evaluated. People decide what is
                            worth building, resolve uncertain cases, and own high-stakes
                            judgement. We engineer around that boundary.
                        </p>
                    </div>

                    <p className="mt-16 text-lg text-[#6E6E6E]">
                        See our <a href="/services" className="underline underline-offset-4 hover:opacity-60">Build capabilities</a>,{' '}
                        <a href="/labs" className="underline underline-offset-4 hover:opacity-60">Labs research</a> and{' '}
                        <a href="/faq" className="underline underline-offset-4 hover:opacity-60">FAQ</a>, or start a
                        discovery conversation below.
                    </p>
                    <p className="mt-4 text-sm uppercase tracking-widest opacity-40">Updated 2026-12-25</p>
                </div>
            </Section>
            <Contact />
        </main>
    );
}
