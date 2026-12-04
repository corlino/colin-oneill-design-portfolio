"use client"

import { CaseStudyLayout, Fill, type CaseStudy } from "@/components/CaseStudyLayout"

/*
 * SAMPLE CASE STUDY (layout experiment), filled in with ED Wait Times content.
 * Anything wrapped in <Fill> is an example placeholder: replace it with your own facts.
 * The page design lives in components/CaseStudyLayout.tsx.
 */

const caseStudy: CaseStudy = {
    draft: true,

    // Summary
    company: "Fraser Health Authority",
    year: "2025",
    title: "ED Wait Times Website Redesign",
    problem: "High posted wait times were discouraging patients from visiting their nearest emergency site.",
    result: "A redesigned dashboard that shows wait times as a range with context, helping patients choose the right site with confidence.",
    role: "UX/UI Designer",
    timeline: "August – November",
    team: <Fill>e.g. 1 designer, 2 VCH developers, FHA stakeholders</Fill>,
    tools: "Figma",
    hero: {
        src: "/edwtproject/edwtHeroImage.png",
        alt: "Final ED Wait Times designs on desktop and mobile",
        width: 4320,
        height: 1200,
    },

    // 01 · Problem & context
    context: "The ED Wait Times website, managed by Vancouver Coastal Health, shows estimated wait times for EDs and Urgent Primary Care Centres across BC’s Lower Mainland. Fraser Health stakeholders were concerned that its method of calculating and displaying wait times was unintentionally discouraging patients from visiting sites.",
    userProblem: "A single high number (the 90th percentile) reads as a guaranteed delay, so patients avoid their local site.",
    businessGoal: "Help patients choose the site that best meets their needs, without making facilities look overwhelmed when they aren’t.",
    constraint: <Fill>One sentence on the specific constraint, e.g. the site is owned by VCH, so changes had to work within their existing data feed.</Fill>,

    // 02 · My role
    owned: [
        "User research with people who had used the site during an emergency",
        "User flows, persona and journey map",
        "Wireframes, iterations and final high-fidelity designs in Figma",
    ],
    collaborated: [
        "Defining pain points with Fraser Health stakeholders",
        <Fill key="vch">Feasibility and data questions with the VCH technical team</Fill>,
    ],

    // 03 · Process
    methods: [
        { method: "User interviews", why: "Understand how people read wait times during a real emergency" },
        { method: "Stakeholder sessions", why: "Surface FHA’s concerns about site avoidance" },
        { method: "Journey mapping", why: "Find where the 90th percentile number caused avoidance" },
        { method: "Wireframing & iteration", why: "Compare layouts for wait times and triage clarity" },
    ],
    keyInsight: "users misinterpret the 90th percentile as a guarantee rather than an estimate, and make high-stakes decisions quickly.",
    artifactLinks: [
        { label: "Persona", href: "/edwtproject/Persona.png" },
        { label: "User Journey Map", href: "/edwtproject/UJM.png" },
    ],

    // 04 · Key decisions & tradeoffs
    decisions: [
        {
            chose: "Show a range of wait times instead of a single 90th percentile number.",
            rejected: <Fill>e.g. Hiding the wait time entirely</Fill>,
            why: <Fill>e.g. Patients still need a realistic expectation; removing the number would reduce trust.</Fill>,
        },
        {
            chose: "Add an hourly trend graph based on historical wait time data.",
            rejected: <Fill>e.g. Real-time patient counts</Fill>,
            why: <Fill>e.g. The data feed only supported historical averages.</Fill>,
        },
        {
            chose: "Add a CTAS graph and a built-in CTAS calculator so users can assess severity.",
            rejected: <Fill>e.g. Linking out to external triage information</Fill>,
            why: <Fill>e.g. Users in an emergency won’t leave the page to read guidance.</Fill>,
        },
    ],

    // 05 · Solution
    solutionImages: [
        { src: "/edwtproject/Current.png", alt: "The current ED Wait Times website", width: 3926, height: 3768, half: true, caption: "Before: a single 90th percentile number with little context" },
        { src: "/edwtproject/New.png", alt: "The redesigned ED Wait Times website", width: 4388, height: 5279, half: true, caption: "After: wait time ranges, trends and triage guidance" },
        { src: "/edwtproject/FinalDesign2.png", alt: "Final desktop browser designs", width: 10979, height: 4067, caption: "Final desktop designs" },
        { src: "/edwtproject/FinalDesign1.png", alt: "Final mobile designs", width: 5450, height: 3424, caption: "Final mobile designs" },
    ],

    // 06 · Outcomes & impact
    outcomes: [
        { value: <Fill>↑ metric</Fill>, label: "Patients choosing the site that best meets their needs" },
        { value: <Fill>↑ metric</Fill>, label: "Understanding of CTAS severity and what wait times mean" },
        { value: <Fill>↑ metric</Fill>, label: "Confidence in wait time accuracy" },
    ],
    outcomesNote: "Under NDA or not yet measured? Describe the direction and size of the change, e.g. “testers found the right site noticeably faster.”",

    // 07 · Reflection
    learned: "Improving an existing platform that people rely on during emergencies was fulfilling. Designing for urgency means designing for interpretation: an accurate number isn’t enough if people read it the wrong way.",
    differently: <Fill>e.g. Test the range display with patients earlier, and push for a standalone FHA tool.</Fill>,

    // Other case studies
    related: [
        { title: "AI Patient Safety Platform", href: "/projects/pslsproject", image: "/pslstn.png" },
        { title: "Calexis AI Chatbot Teams App", href: "/projects/calexisproject", image: "/calexistn.png" },
    ],
}

export default function SampleCaseStudyPage() {
    return <CaseStudyLayout data={caseStudy} />
}
