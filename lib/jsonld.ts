const SITE_URL = 'https://www.strucureo.com';
const ORG_ID = `${SITE_URL}/#organization`;

export function organizationNode() {
    return {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: 'Strucureo',
        alternateName: 'Strucureo Engineering Studio',
        url: SITE_URL,
        logo: {
            '@type': 'ImageObject',
            url: `${SITE_URL}/logo.png`,
            width: 512,
            height: 512,
        },
        description:
            'Strucureo — the name from "structured" plus "creative" — is an engineering studio for embedded and physical-world AI, production agentic operations, and secure systems, across Build, Labs and Industries. Focused on high-trust enterprise and industrial engagements in the UAE and Singapore.',
        email: 'support@strucureo.com',
        telephone: '+919344275731',
        foundingDate: '2026-02-26',
        sameAs: [
            'https://www.linkedin.com/company/strucureo/',
            'https://github.com/strucureo-comp',
            'https://portfolio.strucureo.com',
        ],
        founder: [{ '@id': `${SITE_URL}/#nagaratinam` }],
        knowsAbout: [
            'embedded systems engineering',
            'physical-world AI',
            'production agentic operations',
            'secure data and AI infrastructure',
            'machine vision inspection',
            'hardware software integration',
            'systems engineering',
        ],
        areaServed: [
            { '@type': 'Country', name: 'United Arab Emirates' },
            { '@type': 'Country', name: 'Singapore' },
            { '@type': 'DefinedRegion', name: 'Worldwide' },
        ],
        contactPoint: [
            {
                '@type': 'ContactPoint',
                contactType: 'sales',
                email: 'support@strucureo.com',
                url: `${SITE_URL}/#contact`,
                availableLanguage: ['English'],
                areaServed: [
                    { '@type': 'Country', name: 'United Arab Emirates' },
                    { '@type': 'Country', name: 'Singapore' },
                ],
            },
        ],
        slogan: 'Clarity against complexity',
    };
}

export function founderNode() {
    return {
        '@type': 'Person',
        '@id': `${SITE_URL}/#nagaratinam`,
        name: 'Nagaratinam S',
        jobTitle: 'Managing Director',
        worksFor: { '@id': ORG_ID },
    };
}

export function websiteNode() {
    return {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'Strucureo',
        publisher: { '@id': ORG_ID },
    };
}

export function armNodes() {
    const arms = [
        {
            id: 'build',
            name: 'Strucureo Build',
            description:
                'Strucureo Build is the client engineering arm of Strucureo. It engineers embedded and connected systems, production agentic operations, machine vision workflows, and secure software and data infrastructure from discovery through production.',
        },
        {
            id: 'labs',
            name: 'Strucureo Labs',
            description:
                'Strucureo Labs is the research arm of Strucureo. It turns repeated engineering challenges into evaluated AI agents, machine vision pipelines, embedded prototypes and reusable modules.',
        },
        {
            id: 'industries',
            name: 'Strucureo Industries',
            description:
                'Strucureo Industries is the product arm of Strucureo. It packages validated Labs work into configured industry systems, shaped with early partners.',
        },
    ];
    return arms.map((arm) => ({
        '@type': 'Organization',
        '@id': `${SITE_URL}/#${arm.id}`,
        name: arm.name,
        description: arm.description,
        parentOrganization: { '@id': ORG_ID },
    }));
}

/** Service markup for the Build capabilities we actually list. Pass the visible items. */
export function buildServiceNodes(items: { name: string; description: string }[]) {
    return items.map((service) => ({
        '@type': 'Service',
        serviceType: service.name,
        provider: { '@id': ORG_ID },
        areaServed: [
            { '@type': 'Country', name: 'United Arab Emirates' },
            { '@type': 'Country', name: 'Singapore' },
        ],
        name: service.name,
        description: service.description,
    }));
}

export function breadcrumbList(items: { name: string; url: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: item.url,
        })),
    };
}

export function faqPageNode(items: { question: string; answer: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer,
            },
        })),
    };
}

export function siteGraph() {
    return {
        '@context': 'https://schema.org',
        '@graph': [organizationNode(), founderNode(), websiteNode(), ...armNodes()],
    };
}
