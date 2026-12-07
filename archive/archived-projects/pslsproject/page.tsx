"use client"

import type { ReactNode } from "react"
import { CaseStudyLayout, Fill, type CaseStudy } from "@/components/CaseStudyLayout"
import { ZoomableImage } from "@/components/ZoomableImage"

/*
 * AI PATIENT SAFETY PLATFORM (PSLS) case study, converted from the original page
 * (archived at archive/old-layouts/pslsproject/page.tsx).
 * Anything wrapped in <Fill> is a suggested gap-filler: replace it with your own facts.
 */

/** A text link that opens an image full screen (same viewer as the page images). */
function ImageLink({ src, alt, width, height, children }: { src: string; alt: string; width: number; height: number; children: ReactNode }) {
    return (
        <ZoomableImage
            src={src}
            alt={alt}
            width={width}
            height={height}
            trigger={children}
            triggerClassName="inline cursor-zoom-in text-gray-700 underline underline-offset-4 hover:text-gray-900"
        />
    )
}

const caseStudy: CaseStudy = {
    draft: false,

    // Summary
    company: "Fraser Health Authority",
    year: "2025",
    title: "AI Patient Safety Platform",
    problem: "Lower-harm patient safety incidents were being overlooked because reviewing and reporting on them was slow and manual.",
    result: "An AI-supported platform that themes safety reports automatically and flags key harm areas, so teams can act before harm escalates.",
    role: "UX/UI Designer",
    timeline: "February – October",
    team: "1 designer, working with the Quality team and site patient safety leadership",
    tools: "Figma, Adobe Photoshop",
    hero: {
        src: "/pslsproject/pslsHeroImage.png",
        alt: "High-level mockups of the PSLS platform",
        width: 4320,
        height: 1200,
    },

    // 01 · Problem & context
    context: "The Quality Team oversees the collection, analysis and reporting of patient safety incidents across Fraser Health. Safety reports let front-line staff document any event that caused, or could have caused, harm to a patient, from an unsupervised fall to a delay in lab results. The existing tools let the team view data and pull reports, but the process remained highly manual.",
    userProblem: "Coordinators spend about three weeks each month manually reviewing reports and extracting themes, so lower-harm patterns go unnoticed.",
    businessGoal: "Reduce manual effort and give clearer visibility into key areas of patient harm, so teams prevent harm instead of reacting to it.",
    constraint: "The platform had to build on existing PSLS report data and still produce the consistent monthly reporting packages that site leadership committees rely on.",

    // 02 · My role
    owned: [
        "Research synthesis: persona, user journey map and workflow flowchart",
        "Wireframes and two rounds of iteration on the overview and drilldown",
        "High-fidelity designs and the final mockups in Figma",
    ],
    collaborated: [
        "Stakeholder interviews, workflow observations and feedback sessions with the Quality team",
        "Understanding what site patient safety leadership committees need from monthly reporting packages",
    ],

    // 03 · Process
    methods: [
        { method: "Stakeholder interviews", why: "Understand how the Quality team reviews, themes and reports on safety events" },
        { method: "Workflow observation", why: "See where manual review and report creation slowed coordinators down" },
        { method: "Journey mapping", why: "Find where lower-harm patterns were being missed" },
        { method: "Iterative feedback", why: "Test dashboard layouts and drilldowns with the team across iterations" },
    ],
    keyInsight: "coordinators spend three weeks manually reviewing and generating monthly reports for each site, so patterns across lower-harm events go unnoticed until resources are available to address them.",
    artifactLinks: [
        { label: "Persona", href: "/pslsproject/psls-persona.png" },
        { label: "User Journey Map", href: "/pslsproject/psls-ujm.png" },
        { label: "Workflow Flowchart", href: "/pslsproject/psls-flowchart.png" },
    ],

    // 04 · Key decisions & tradeoffs
    decisions: [
        {
            chose: "An AI theming engine that groups large volumes of safety reports into themes and sub-themes.",
            rejected: "Keeping manual theme extraction by coordinators.",
            why: "Manual review took about three weeks per monthly report and produced inconsistent results.",
        },
        {
            chose: "Show low-harm and high-harm event metrics side by side.",
            rejected: "Focusing only on severe incidents, as teams did before.",
            why: "Most incidents fall under Harm Levels 1–3, and their patterns are early warning signs of serious harm.",
        },
        {
            chose: "Risk flagging that highlights areas with potential for high-harm events.",
            rejected: "Relying on monthly reports to surface problems after harm has already occurred.",
            why: "Teams were responding reactively. Flags surface early warning signs so coordinators can step in sooner, while they stay in control of interpreting the data and deciding what to act on.",
        },
    ],

    // 05 · Solution
    solutionImages: [            // Evolution: wireframes → high fidelity → final design (third: true = one same-height row)
        {
            src: "/pslsproject/wireframefull.png",
            alt: "PSLS wireframe of the overview and drilldown",
            width: 7089,
            height: 4634,
            third: true,
            caption: (
                <>
                    <strong className="text-gray-700">01 Wireframes.</strong> The overview and drilldown, refined over{" "}
                    <ImageLink src="/pslsproject/initialwireframes.png" alt="Iteration 1 and 2 wireframes of the overview and drilldown" width={11584} height={5174}>two rounds of iteration</ImageLink>.
                </>
            ),
        },
        {
            src: "/pslsproject/Ideation2.png",
            alt: "Initial high-fidelity designs",
            width: 6264,
            height: 4044,
            third: true,
            caption: <><strong className="text-gray-700">02 High fidelity.</strong> Initial designs for AI themes and harm-level metrics.</>,
        },
        {
            src: "/pslsproject/finalmockup.png",
            alt: "Final PSLS design mockup",
            width: 1986,
            height: 1843,
            third: true,
            caption: <><strong className="text-gray-700">03 Final design.</strong> An AI-supported patient safety platform.</>,
        },
        { src: "/pslsproject/finaldesigns.png", alt: "Final overview and drilldown designs", width: 6076, height: 3166, caption: "Final designs: AI themes and sub-themes, a harm-area dashboard, and risk flags for proactive intervention" },
    ],
    solutionNote: (
        <>
            <p className="mb-6">
                <strong className="text-gray-900">What changed.</strong>{" "}
                Coordinators were working across{" "}
                <ImageLink src="/pslsproject/current.png" alt="One of several existing patient safety dashboards" width={4674} height={2664}>several manual dashboards</ImageLink>.
                The platform groups safety reports into AI-generated themes and sub-themes, shows low- and high-harm metrics side by side,
                and flags areas with potential for high-harm events, so teams can act before harm happens.
            </p>
            <p>
                <strong className="text-gray-900">Early concepts.</strong>{" "}
                Before the final design, I explored{" "}
                <ImageLink src="/pslsproject/solution2.png" alt="Proposed PSLS solution: AI themes and harm-level metrics" width={3001} height={3097}>AI themes and harm-level metrics</ImageLink>{" "}
                and{" "}
                <ImageLink src="/pslsproject/solution.png" alt="Proposed PSLS solution: a modern dashboard" width={2177} height={1907}>a modern dashboard for exploring safety trends</ImageLink>.
            </p>
        </>
    ),

    // 06 · Outcomes & impact
    outcomes: [
        { value: "3 weeks", label: "Of manual review per monthly site report, the work AI theming is designed to cut (projected)" },
        { value: "Harm Levels 1–3", label: "The majority of incidents, now surfaced alongside severe cases instead of being overlooked" },
        { value: "Reactive → proactive", label: "Risk flags point teams to areas with potential for high-harm events before harm escalates (projected)" },
    ],
    outcomesNote: (
        <span className="block">
            <strong className="text-gray-700">Validation and its limits.</strong>{" "}
            These outcomes are projected, not measured. They come from stakeholder interviews, workflow observation and feedback sessions with the Quality team, and there is no before-and-after data yet.
        </span>
    ),

    // 07 · Reflection
    learned: "Approaching patient harm proactively can shift organizational culture, helping teams move from reacting to harm events toward preventing them. The project also reinforced trust in AI, not as a replacement for healthcare staff but as support that makes their work more efficient and improves the quality of care.",
    differently: (
        <ul className="ml-5 list-disc space-y-2">
            <li>Validate the AI-generated themes with coordinators earlier, to build trust in the output.</li>
            <li>Measure report prep time before the redesign, so the impact could be compared after launch.</li>
        </ul>
    ),
    nextSteps: (
        <ul className="ml-5 list-disc space-y-2">
            <li>Pilot the platform with one site’s Quality team.</li>
            <li>Compare report prep time against the current three weeks per monthly report.</li>
            <li>Check the AI-generated themes against coordinators’ manual themes for accuracy.</li>
        </ul>
    ),

    // Other case studies
    related: [
        { title: "Pocket Watch", href: "/projects/pocketwatchproject", image: "/pocketwatchtn.png" },
        { title: "ED Wait Times Website Redesign", href: "/projects/edwtproject", image: "/edwttn.png" },
        { title: "Critical Care Capacity Module", href: "/projects/criticalcareproject", image: "/criticalcarecapacitymoduletn.png" },
    ],
}

export default function PSLSProjectPage() {
    return <CaseStudyLayout data={caseStudy} />
}
