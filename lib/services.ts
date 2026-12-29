import type { LucideIcon } from 'lucide-react';
import {
    Bot,
    CircuitBoard,
    Layers,
    ScanEye,
    Server,
    ShieldCheck,
} from 'lucide-react';

export type ServiceItem = {
    title: string;
    anchor: string;
    description: string;
    includes: string[];
    icon: LucideIcon;
};

/**
 * Capability list, not a product catalogue. Each heading describes scope we can
 * work in; none of them asserts production readiness, certification or a
 * delivered result. See docs/campaign-2026-11/facts-register.md (F-05, F-06).
 */
export const SERVICES: ServiceItem[] = [
    {
        title: 'Systems Engineering',
        anchor: 'product-systems',
        description:
            'Technical discovery, feasibility, prototyping, integration and product development — one path from an unclear problem to something you can operate.',
        includes: ['Discovery', 'Feasibility', 'Prototyping', 'Integration', 'Product development'],
        icon: Layers,
    },
    {
        title: 'Software & Platforms',
        anchor: 'software-infrastructure',
        description:
            'Backends, platforms, APIs and systems architecture, designed for the load and the change the system will actually meet.',
        includes: ['Backend systems', 'APIs', 'Platform architecture', 'Technical integrations', 'Infrastructure'],
        icon: Server,
    },
    {
        title: 'AI & Agent Systems',
        anchor: 'ai-agentic',
        description:
            'Agents, orchestration and tool integration, built so behaviour is observed, bounded and reviewable rather than assumed.',
        includes: ['Agent design', 'Tool integration', 'Orchestration', 'Evaluations', 'Controlled learning workflows'],
        icon: Bot,
    },
    {
        title: 'Embedded & Connected Systems',
        anchor: 'embedded',
        description:
            'Embedded Linux, device integration, gateways and the boundary where hardware meets software.',
        includes: ['Embedded Linux', 'Device integration', 'Gateways', 'Sensor and bus interfaces', 'Hardware–software interfaces'],
        icon: CircuitBoard,
    },
    {
        title: 'Machine Vision',
        anchor: 'machine-vision',
        description:
            'Visual inspection and defect detection, with the feedback loop that shows whether the system is actually working on your line.',
        includes: ['Visual inspection', 'Defect detection', 'Labelled feedback', 'Candidate evaluation', 'Controlled deployment'],
        icon: ScanEye,
    },
    {
        title: 'Secure Infrastructure',
        anchor: 'secure-data',
        description:
            'Permissioned data access, isolation, policy enforcement and privacy-oriented architecture for systems that hold sensitive data.',
        includes: ['Permissioned access', 'Isolation', 'Policy enforcement', 'Threat modelling', 'Privacy-oriented design'],
        icon: ShieldCheck,
    },
];
