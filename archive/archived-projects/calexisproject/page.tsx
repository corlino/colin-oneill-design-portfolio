"use client"

import { CaseStudyLayout, Fill, type CaseStudy } from "@/components/CaseStudyLayout"

/*
 * CALEXIS AI CHATBOT case study, converted from the original page
 * (archived at archive/old-layouts/calexisproject/page.tsx).
 * Anything wrapped in <Fill> is a suggested gap-filler: replace it with your own facts.
 */

const caseStudy: CaseStudy = {
    draft: true,

    // Summary
    company: "Fraser Health Authority",
    year: "2025",
    title: "Calexis AI Chatbot Teams App",
    problem: "IT support staff were manually searching hundreds of pages of scattered guides to answer a high volume of requests.",
    result: "An AI chatbot inside Microsoft Teams that answers from internal documentation, projected to halve query resolution time.",
    role: "UX/UI Designer",
    timeline: "January – June",
    team: <Fill>e.g. 1 designer, Advance IT managers and specialists, developers</Fill>,
    tools: "Figma",
    hero: {
        src: "/calexisproject/calexisHeroImage.png",
        alt: "Calexis chatbot high-level designs",
        width: 4320,
        height: 1200,
    },

    // 01 · Problem & context
    context: "The Advance IT team at Fraser Health manages staff requests about the Meditech Expanse platform, which supports healthcare information systems and data management. Their inquiries cover system functionality, onboarding and troubleshooting, and all of them depend on quick access to accurate, up-to-date documentation.",
    userProblem: "Support materials are scattered across multiple websites, so answering a request means manually searching hundreds of pages of QRGs.",
    businessGoal: "Improve response time for a high volume of complex IT requests.",
    constraint: <Fill>One sentence on the specific constraint, e.g. the tool had to build on the existing AVA chatbot and only answer from approved internal documentation.</Fill>,

    // 02 · My role
    owned: [
        "Research on AI assistant interface best practices",
        "Audit of the existing AVA chatbot",
        "User flows, persona, journey map, and high-fidelity designs in Figma",
    ],
    collaborated: [
        "Stakeholder interviews with Advance IT managers and specialists",
        <Fill key="dev">Scoping the LLM search and Teams integration with the development team</Fill>,
    ],

    // 03 · Process
    methods: [
        { method: "Best-practice research", why: "Learn proven interface patterns for AI assistants" },
        { method: "Stakeholder interviews", why: "Understand how Advance IT managers and specialists handle requests" },
        { method: "Chatbot audit", why: "Identify usability gaps in the existing AVA chatbot" },
        { method: "Journey mapping", why: "Find where time was lost searching for documentation" },
    ],
    keyInsight: "support staff lose time hunting through hundreds of pages of QRGs spread across multiple websites, and the existing public chatbot was too limited in scope to help.",
    artifactLinks: [
        { label: "Persona", href: "/calexisproject/calexis-userpersona.png" },
        { label: "User Journey Map", href: "/calexisproject/calexis-ujm.png" },
        { label: "Support Team User Flow", href: "/calexisproject/problem.png" },
        { label: "Support Team User Journey", href: "/calexisproject/calexis-ufc.png" },
    ],

    // 04 · Key decisions & tradeoffs
    decisions: [
        {
            chose: "Embed the chatbot in Microsoft Teams.",
            rejected: <Fill>e.g. A standalone web app</Fill>,
            why: "Staff already work in Teams, so familiar tooling improves adoption and keeps the tool in daily workflows.",
        },
        {
            chose: "Show clear citations and source references with every answer.",
            rejected: <Fill>e.g. Answers without sources</Fill>,
            why: "Support staff need to trust and verify answers before passing them on, so accuracy has to be visible.",
        },
        {
            chose: "Extend the legacy AVA chatbot, scoped for internal IT use.",
            rejected: <Fill>e.g. Building a new chatbot from scratch, or widening the public AVA</Fill>,
            why: <Fill>e.g. The audit showed AVA’s public scope was too limited; extending it was faster and kept a framework that can scale to future AI tools.</Fill>,
        },
    ],

    // 05 · Solution
    solutionImages: [
        { src: "/calexisproject/solution.png", alt: "Calexis solution overview", width: 6882, height: 5613, half: true, caption: "A centralized, LLM-powered internal chatbot" },
        { src: "/calexisproject/mockup.png", alt: "Calexis chatbot mockup", width: 2648, height: 2190, half: true, caption: <Fill>Caption for this mockup</Fill> },
        { src: "/calexisproject/ideation2.png", alt: "Improved high-fidelity designs", width: 4668, height: 5109, half: true, caption: "Conversational UI patterns for efficient retrieval" },
        { src: "/calexisproject/ideation.png", alt: "Improved high-fidelity designs", width: 4023, height: 6144, half: true, caption: "Citations and source references for trust" },
        { src: "/calexisproject/finaldesigns.png", alt: "Final Calexis designs in Microsoft Teams", width: 14178, height: 6855, caption: "Final designs: context-aware answers from internal documentation, inside Microsoft Teams" },
    ],

    // 06 · Outcomes & impact
    outcomes: [
        { value: "−50%", label: "Query resolution time (projected)" },
        { value: <Fill>↑ metric</Fill>, label: "User satisfaction through faster access to information (projected)" },
        { value: <Fill>↑ metric</Fill>, label: "A scalable framework for future AI tools across Fraser Health" },
    ],
    outcomesNote: "These are projected results. Replace them with measured numbers, or the direction and size of the change, once available.",

    // 07 · Reflection
    learned: "This project reinforced the value of all-in-one platforms in streamlining workflows. Effective AI tools need strong UX foundations, reliable data, and close collaboration with IT and data teams to be useful in the real world.",
    differently: <Fill>e.g. Test with support specialists earlier, and set up a way to measure resolution time before launch.</Fill>,

    // Other case studies
    related: [
        { title: "Pleach App", href: "/projects/pleachproject", image: "/pleachtn.png" },
        { title: "AI Patient Safety Platform", href: "/projects/pslsproject", image: "/pslstn.png" },
    ],
}

export default function CalexisProjectPage() {
    return <CaseStudyLayout data={caseStudy} />
}
