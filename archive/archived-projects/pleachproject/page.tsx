"use client"

import { CaseStudyLayout, Fill, type CaseStudy } from "@/components/CaseStudyLayout"

/*
 * PLEACH case study, converted from the original page
 * (archived at archive/old-layouts/pleachproject/page.tsx).
 * Anything wrapped in <Fill> is a suggested gap-filler: replace it with your own facts.
 */

const caseStudy: CaseStudy = {
    draft: true,

    // Summary
    company: "Personal Project",
    year: "2025",
    title: "Pleach App",
    problem: "Lawyers spend significant time researching the rules for each document and jurisdiction, and a missed deadline can be catastrophic for their clients.",
    result: "A working prototype that turns an uploaded case document into an editable, downloadable compliance checklist.",
    role: "Product Designer & Developer",
    timeline: "September – Present",
    team: <Fill>e.g. Solo</Fill>,
    tools: "Figma, GitHub, TypeScript, OpenAI ChatGPT",
    hero: {
        src: "/pleachproject/pleachHeroImage.png",
        alt: "Pleach platform screens",
        width: 4320,
        height: 1200,
    },

    // 01 · Problem & context
    context: "Pleach is a lightweight compliance tool for legal and case documentation. Users drag and drop a case document, and based on its type the tool generates a tailored checklist of compliance rules and procedural requirements. Checklists can be edited and downloaded to keep on file, giving teams a defensible record of completed work.",
    userProblem: "Rules and procedures differ by document type and jurisdiction, research takes significant time, and platforms like Clio are hard to adopt.",
    businessGoal: "Reduce the risk of missed procedural tasks and malpractice exposure with clear, auditable records.",
    constraint: <Fill>One sentence on the specific constraint, e.g. AI output had to stay human-validated, because legal teams can’t delegate compliance fully to automation.</Fill>,

    // 02 · My role
    owned: [
        "Interviews with legal and operations professionals",
        "Concept, wireframes and UI design in Figma",
        "Building the working prototype in TypeScript",
    ],
    collaborated: [
        <Fill key="c1">Who you worked with, e.g. legal professionals who gave feedback on the concept</Fill>,
    ],

    // 03 · Process
    methods: [
        { method: "User interviews", why: "Surface repeat risks in legal and operations compliance workflows" },
        { method: "Wireframing", why: "Shape a simple upload → checklist flow" },
        { method: "UI design", why: "Create an easy-to-use tool with straightforward steps and feedback" },
        { method: "Working prototype", why: "Test a rule-based parsing engine as a placeholder before validation" },
    ],
    keyInsight: "missing a deadline is catastrophic for lawyers because of the consequences for their clients, yet the rules for each document type and jurisdiction take significant time to research.",
    artifactLinks: [],

    // 04 · Key decisions & tradeoffs
    decisions: [
        {
            chose: "A lightweight drag-and-drop tool focused on one job: generating a compliance checklist.",
            rejected: "An all-in-one practice platform like Clio.",
            why: "Interviewees struggled to adopt centralized platforms like Clio.",
        },
        {
            chose: "Human-validated automation: users can edit, move or delete any checklist item after parsing.",
            rejected: "Full delegation to AI.",
            why: <Fill>e.g. Legal teams are accountable for every requirement, so they need to review and correct what the tool generates.</Fill>,
        },
        {
            chose: "A rule-based engine for parsing documents, as a placeholder before validation.",
            rejected: <Fill>e.g. Starting with an LLM-only parser</Fill>,
            why: <Fill>e.g. Rules are predictable and easy to test while the concept is validated with users.</Fill>,
        },
    ],

    // 05 · Solution
    solutionImages: [
        { src: "/pleachproject/wireframes.png", alt: "Pleach wireframes", width: 5998, height: 4646, caption: "Wireframes: upload a document, review the generated checklist, download it" },
        { src: "/pleachproject/designs.png", alt: "Pleach UI designs", width: 6100, height: 4624, caption: "Improved designs: simple steps, editable checklist items and downloadable records" },
        { src: "/pleachproject/Demo.gif", alt: "Pleach working prototype demo", width: 1920, height: 1080, caption: "The working prototype: upload, process, edit and download a case-specific checklist" },
    ],

    // 06 · Outcomes & impact
    outcomes: [
        { value: <Fill>↓ metric</Fill>, label: "Risk of missed procedural tasks (projected)" },
        { value: <Fill>↑ metric</Fill>, label: "Clearer audit trails for malpractice investigations (projected)" },
        { value: <Fill>↑ metric</Fill>, label: "Time saved researching rules per document (projected)" },
    ],
    outcomesNote: "These are projected results; the prototype hasn’t been tested with users yet.",

    // 07 · Reflection
    learned: <Fill>What you learned, e.g. building the prototype yourself showed where AI assistance adds value and where users need control.</Fill>,
    differently: "Next, I’ll validate the prototype with people working in legal and compliance. Usability testing will show how users upload documents and interpret the checklist, and interviews will refine the interaction model and confirm the concept improves efficiency.",

    // Other case studies
    related: [
        { title: "Calexis AI Chatbot Teams App", href: "/projects/calexisproject", image: "/calexistn.png" },
        { title: "Beam Buddy", href: "/projects/beambuddyproject", image: "/beambuddytn.png" },
    ],
}

export default function PleachProjectPage() {
    return <CaseStudyLayout data={caseStudy} />
}
