"use client"

import { CaseStudyLayout, type CaseStudy } from "@/components/CaseStudyLayout"
import { ZoomableImage } from "@/components/ZoomableImage"

/*
 * POCKET WATCH case study, written from the "Pocket Watch: Case Study" doc
 * and laid out with the shared case study template
 * (the old page is archived at archive/old-layouts/pocketwatchproject/page.tsx).
 * Image slots with an empty src show as dashed "Add image" boxes: they are the
 * screenshots of the built app the doc calls for. Add the files to
 * /public/pocketwatchproject/, fill in src/width/height, then set draft: false.
 */

const caseStudy: CaseStudy = {
    draft: false,                 // set to false once the built-app screenshots are added

    /* ================= SUMMARY ================= */
    company: "Personal Project",
    year: "2026",
    title: "Pocket Watch",
    problem: "My bank app showed a balance and a list of charges, but not where my money went or whether I was saving enough.",
    result: "A personal finance app I designed and shipped solo, which cut my monthly money review from about 2 hours to 5 minutes.",
    role: "Product Designer and builder",
    timeline: "Concept Dec 2025 – Jan 2026; built and tested in about two weeks, Nov 2026",
    team: "Solo, with an AI assistant for research and docs, and Claude Code for development",
    tools: "Figma, Claude Code, Next.js, Supabase, Vercel",
    summaryLinks: [
        { label: "Pocket Watch demo", href: "https://pocket-watch-demo.vercel.app/home" },
    ],
    hero: {
        src: "/pocketwatchproject/pocketwatchHeroImage.png",
        alt: "Pocket Watch mobile app screens",
        width: 4320,
        height: 1200,
    },

    /* ================= 01 · PROBLEM & CONTEXT ================= */
    context: (
        <>
            <span className="block mb-4">
                For years I had a loose sense of my own finances, and as they grew more complex, with more bills and recurring
                payments, that vagueness turned into anxiety about whether I was saving enough. Getting real answers from
                my bank app meant hours of sorting by hand.
            </span>
            <span className="block">
                I’m not alone. Money is the top source of stress for 43% of Canadians (<a href="https://www.fpcanada.ca/2026-financial-stress-index" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-gray-900">FP Canada, 2026</a>), and 77% of US adults
                call the cost of living a significant source of stress (<a href="https://www.apa.org/pubs/reports/stress-in-america/2026" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-gray-900">APA, 2026</a>
). The app is for people who aren’t in crisis
                and don’t need debt or investment tools. We’ve tried spreadsheets or budgeting apps and quit because of the
                effort, and they read trends faster from a chart than from a list of charges.
            </span>
        </>
    ),
    userProblem: "Bank apps show a balance and a list of charges, but not categories, patterns over time or savings rate. Calculating expenses and income takes hours of manual sorting.",
    businessGoal: "Fill the gaps that bank apps are missing: show savings, recurring transactions, income and expenses clearly enough to show users how much they are saving in a month in seconds.",
    constraint: "A solo designer with no engineering team, building with no bank sign-in, on basic tier infrastructure.",

    /* ================= 02 · MY ROLE ================= */
    owned: [
        "Every product decision, from problem framing to the final build",
        "What my bank app lacked, and who the app is for",
        "Layout, hierarchy and the core screens in Figma",
        "Revising the PRD, architecture, style guide and component specs until they matched my vision",
        "Approving the build plan, checking code against the specs, and every fix from testing",
    ],
    collaborated: [
        "An AI assistant sharpened the problem wording, and drafted the PRD, technical architecture, style guide and component specs based on well-defined guardrails",
        "Claude Code wrote the build plan, generated the code, helped debug and reviewed edge cases",
    ],

    /* ================= 03 · PROCESS ================= */
    methods: [
        { method: "Bank app audit", why: "Pin down what my everyday tool couldn’t show: categories, patterns over time and savings rate" },
        { method: "Secondary research", why: "Read articles to understand the current state of how young people view finances and speak with users to validate whether money anxiety is a modern problem experienced by others" },
        { method: "IA & wireframes", why: "Map the information architecture, then design the core screens in Figma" },
        { method: "Specs before code", why: "A PRD, architecture doc, style guide and component specs gave Claude Code full context, keeping its output accurate and consistent" },
        { method: "Build, test, refine", why: "Test with months of sample transactions, then my own day-to-day use" },
    ],
    keyInsight: "the anxiety comes from not knowing. People quit trackers because of the effort, so logging must take seconds, and the app should fill the gaps of bank apps, not imitate them.",
 

    /* ================= 04 · KEY DECISIONS & TRADEOFFS ================= */
    decisions: [
        {
            chose: "Lead with monthly net cash flow and savings rate, with income and expenses beneath: the gaps my bank app leaves.",
            rejected: "The “My Current Balance” headline from my Figma concept. After using the app I never looked at it, because my bank app already shows it.",
            why: "It duplicated the bank app and pulled attention to a number that rises and falls with paydays. Tradeoff: Pocket Watch is a companion to my bank app, not a replacement.",
        },
        {
            chose: "Manual entry and simple math: log each purchase and pick its category, and the app adds everything up in real time, like a calculator.",
            rejected: "A bank connection with automatic import.",
            why: "It would have added a bank sign-in and linked accounts, and the point was to keep the app simple. Tradeoff: manual entry is effort, so Add Transaction is a single bottom sheet that takes about 10 seconds.",
        },
    ],

    /* ================= 05 · SOLUTION ================= */


    solutionImages: [            // Evolution: wireframe → high fidelity → prototype (third: true = three in one row)
        {
            src: "/pocketwatchproject/wireframes.png",
            alt: "Pocket Watch wireframes of the core screens",
            width: 2654,
            height: 3584,
            third: true,
            caption: (
                <>
                    <strong className="text-gray-700">01 Wireframes.</strong> Mapping the core screens and{" "}
                    <ZoomableImage
                        src="/pocketwatchproject/pwinfoarch.png"
                        alt="Pocket Watch information architecture"
                        width={2388}
                        height={8192}
                        trigger="information architecture"
                        whiteBackground
                        triggerClassName="inline cursor-zoom-in text-gray-700 underline underline-offset-4 hover:text-gray-900"
                    />.
                </>
            ),
        },
        {
            src: "/pocketwatchproject/mainpages.png",
            alt: "Pocket Watch high-fidelity Figma designs",
            width: 2633,
            height: 3413,
            third: true,
            caption: <><strong className="text-gray-700">02 High fidelity.</strong> The core screens designed in Figma.</>,
        },
        {
            src: "/pocketwatchproject/pwprototype.png",
            alt: "Nine screens of the built Pocket Watch app with demo data: Home, Analytics, Budget, Profile, Add Transaction and more",
            width: 970,
            height: 2004,
            third: true,
            caption: (
                <>
                    <strong className="text-gray-700">03 Prototype.</strong> The working app, built from the specs.{" "}
                    <a href="https://pocket-watch-demo.vercel.app/home" target="_blank" rel="noopener noreferrer" className="text-gray-700 underline underline-offset-4 hover:text-gray-900">Try the demo</a>
                </>
            ),
        },
    ],
    solutionNote: (
        <>
            <p className="mb-6">
                <strong className="text-gray-900">How it was built.</strong>{" "}
                Claude Code built the working app from my specs in a few hours: a mobile web app on Next.js and Supabase,
                hosted on Vercel. I approved its build plan and checked the code against the architecture and specs, then
                spent about two weeks testing it with months of sample transactions and my own day-to-day use.
            </p>
            <p>
                <strong className="text-gray-900">The documents behind it.</strong>{" "}
                Before any code, I wrote four documents with an AI assistant and revised them until they matched my vision:
                a PRD for what to build and why, a technical architecture document for how the system fits together, a style
                guide for color, type and spacing, and component specs for every card, chart and row. Together they were
                Claude Code’s build contract, which is why the built app matches the design.
            </p>
        </>
    ),
    documents: [
        { label: "Product Requirements Document", href: "/pocketwatchproject/docs/PocketWatch-PRD.pdf", meta: "PRD · PDF, 30 pages" },
        { label: "Technical Architecture Document", href: "/pocketwatchproject/docs/PocketWatch-Technical-Architecture.pdf", meta: "TAD · PDF, 25 pages" },
        { label: "UI Component Specifications", href: "/pocketwatchproject/docs/PocketWatch-Component-Specs.pdf", meta: "Component specs · PDF, 63 pages" },
        { label: "Design System & Style Guide", href: "/pocketwatchproject/docs/PocketWatch-Style-Guide.pdf", meta: "Style guide · PDF, 44 pages" },
    ],

    /* ================= 06 · OUTCOMES & IMPACT ================= */
    outcomes: [
        { value: "2 hrs → 5 min", label: "Monthly money review, from hours of sorting to a quick check" },
        { value: "~10 sec", label: "To log a purchase; income, expenses and savings update instantly" },
        { value: "2 weeks", label: "From specs to a working app, with the build of the first MVP taking only a few hours" },
    ],
    outcomesNote: (
        <>
            <div className="mb-3">
                <strong className="text-gray-700">What testing and daily use changed.</strong>
                <ul className="mt-2 ml-5 list-disc space-y-1">
                    <li>Supabase’s free tier has no automatic backups, so I added a manual backup that saves to my phone and restores by overwriting.</li>
                    <li>The amount field’s auto-focus pushed the form up and outside the visible screen when the keyboard came up. To fix this I removed the auto-focus and kept the transaction pop-up fixed after opening.</li>
                    <li>
                        The balance headline went unused, which led to{" "}
                        <a href="#decision-1" className="text-gray-700 underline underline-offset-4 hover:text-gray-900">Decision 01</a>.
                    </li>
                    <li>Overall the solution lowered my level of anxiety, the month of November 2026 was so clear to me and I am more optimistic for the future of my savings.</li>

                </ul>
            </div>
            <span className="block">
                <strong className="text-gray-700">Validation and its limits.</strong>{" "}
                The problem is common, as the research shows. Next is a usability
                test with five people in the target audience, measuring time on tasks, and error rate.
            </span>
        </>
    ),

    /* ================= 07 · REFLECTION ================= */
    learned: "Speed comes from direction. AI took Pocket Watch from concept to working app in a few hours of build time, but only because the hard thinking came first: the problem, the bank app audit and four specs. My role shifted from writing every line to directing, reviewing and deciding. Faster building also lets me test ideas and iterated quicker.",
    differently: "Design for data safety from day one: in a finance app, durability is part of the experience, not an infrastructure detail. I’d also get other people using the app earlier.",
    nextSteps: "Conduct a five-person usability test with the target audience, and implement automatic backups.",

    /* ================= OTHER CASE STUDIES ================= */
    related: [
        { title: "ED Wait Times Website Redesign", href: "/projects/edwtproject", image: "/edwttn.png" },
        { title: "Critical Care Capacity Module", href: "/projects/criticalcareproject", image: "/criticalcarecapacitymoduletn.png" },
        { title: "Colintaire", href: "/projects/colintaireproject", image: "/colintairetn.png" },
    ],
}

export default function PocketWatchProjectPage() {
    return <CaseStudyLayout data={caseStudy} />
}
