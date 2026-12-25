const SITE_URL = 'https://www.strucureo.com';

const BODY = `# Strucureo

> Strucureo is an engineering studio for embedded and physical-world AI, production agentic operations, and secure systems across Build, Labs, and Industries — focused on high-trust enterprise and industrial engagements in the UAE and Singapore.

A fuller version of this document is available at ${SITE_URL}/llms-full.txt.

## Arms

- Strucureo Build (${SITE_URL}/services): client engineering for embedded and connected systems, production agentic operations, machine vision, and secure data and software infrastructure.
- Strucureo Labs (${SITE_URL}/labs): applied R&D turning repeated engineering problems into evaluated prototypes, agent harnesses, vision pipelines, and reusable modules.
- Strucureo Industries (${SITE_URL}/industries): industry systems packaged from validated Labs work, shaped with early partners.

## Key pages

- Home: ${SITE_URL}/
- Services (Build): ${SITE_URL}/services
- Labs: ${SITE_URL}/labs
- Industries: ${SITE_URL}/industries
- Approach: ${SITE_URL}/approach
- UAE: ${SITE_URL}/uae
- India: ${SITE_URL}/india
- About: ${SITE_URL}/about
- FAQ: ${SITE_URL}/faq
- Blog: ${SITE_URL}/blog
- RSS feed: ${SITE_URL}/blog/rss.xml

## Capabilities (Build)

- Product & Systems Engineering: technical discovery, feasibility, prototyping, integration, and product development.
- Software & Infrastructure Engineering: backends, platforms, APIs, systems architecture, and technical integrations.
- AI & Agentic Systems Engineering: agent design, tool integration, orchestration, evaluations, and controlled learning workflows.
- Embedded & Connected Systems: embedded Linux, device integration, gateways, sensor/bus interfaces, and hardware-software boundaries.
- Machine Vision & Inspection: visual inspection, defect detection, uncertain-case routing, labelled feedback, and candidate evaluation.
- Secure Data & AI Infrastructure: permissioned access, isolation, policy enforcement, threat modelling, and privacy-oriented architecture.

## Engagement path

1. Discovery: map the problem, current equipment or software environment, constraints, and target outcome.
2. Feasibility: test assumptions that decide whether the approach works before committing to a build.
3. Prototype: bounded build against real conditions with unknowns stated plainly.
4. Pilot: limited deployment with defined measurements and observed behaviour.
5. Production & support: engineering, handover, operating limits, and post-handover support.

## Pricing

- Each engagement is scoped and priced on its own work after discovery and feasibility.
- Stage scopes are agreed before build begins; we do not carry a website-project price floor into engineering work.

## Focus markets

- Primary acquisition focus: United Arab Emirates (Dubai, Abu Dhabi) and Singapore.
- Remote engineering studio; other markets (including India) are handled case by case.

## Contact

- Website: ${SITE_URL}
- Email: support@strucureo.com
- Phone: +919344275731
- Portfolio: https://portfolio.strucureo.com
- LinkedIn: https://www.linkedin.com/company/strucureo/
- GitHub: https://github.com/strucureo-comp
`;

export async function GET() {
    return new Response(BODY, {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
        },
    });
}
