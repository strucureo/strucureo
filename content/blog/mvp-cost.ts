import type { Post } from '@/lib/blog';

export const mvpCost: Post = {
    slug: 'how-much-does-an-mvp-cost-in-india-and-dubai',
    title: 'How to scope a technical prototype or first system build',
    summary: 'How Strucureo scopes and prices technical prototypes and first-stage systems for teams in the UAE, Singapore, and beyond.',
    date: '2026-10-10',
    updated: '2026-12-25',
    category: 'Build',
    draft: false,
    takeaways: [
        'Cost is driven by technical risk, hardware or software boundaries, and integration complexity.',
        'A focused prototype tests the riskiest assumption under real conditions before scaling.',
        'Each stage is scoped and priced on its own engineering work, with no website-project price floor.',
    ],
    body: [
        {
            type: 'paragraph',
            segments: [
                { text: 'When teams scope a first build or technical prototype, the first question is almost always cost. The honest answer is that it depends on technical scope, unknowns, and operating constraints — not on a template package price.' },
            ],
        },
        {
            type: 'heading',
            level: 2,
            text: 'What actually drives the cost',
        },
        {
            type: 'paragraph',
            segments: [
                { text: 'Three things move engineering cost more than anything else: how many interfaces the system must cross (devices, sensors, APIs, databases, or agentic tools), what evaluation or verification harness is required, and what security and isolation guarantees apply.' },
            ],
        },
        {
            type: 'heading',
            level: 2,
            text: 'Test the riskiest assumption first',
        },
        {
            type: 'paragraph',
            segments: [
                { text: 'The most common mistake is trying to build the entire production system before proving the core mechanism. A bounded prototype exists to test the riskiest assumption against real data and real constraints, with everything still unknown labelled clearly.' },
            ],
        },
        {
            type: 'paragraph',
            segments: [
                { text: 'That is why every engagement starts with discovery and feasibility rather than a generic price list. We work out what has to be proven first, present the options and trade-offs, and agree scope before build begins.' },
            ],
        },
        {
            type: 'heading',
            level: 2,
            text: 'How we price and where we focus',
        },
        {
            type: 'paragraph',
            segments: [
                { text: 'Each engagement is scoped and priced on its own engineering work — discovery, feasibility, prototype, pilot, and production support. We do not carry a website-project price floor into engineering work.' },
            ],
        },
        {
            type: 'paragraph',
            segments: [
                { text: 'Strucureo operates as a remote engineering studio focused on enterprise and industrial engagements in the UAE and Singapore, with other markets (including India) handled case by case.' },
            ],
        },
        {
            type: 'heading',
            level: 2,
            text: 'How to get a real scope',
        },
        {
            type: 'paragraph',
            segments: [
                { text: 'Share the problem, current equipment or software environment, constraints, and timeline through the contact form or at support@strucureo.com. You get a technical read on feasibility before committing to a build.' },
            ],
        },
    ],
};
