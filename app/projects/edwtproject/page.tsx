"use client"

import type { ReactNode } from "react"
import { CaseStudyLayout, Fill, type CaseStudy } from "@/components/CaseStudyLayout"
import { ZoomableImage } from "@/components/ZoomableImage"

/*
 * ED WAIT TIMES case study, converted from the original page
 * (archived at archive/old-layouts/edwtproject/page.tsx).
 * Anything wrapped in <Fill> is a suggested gap-filler: replace it with your own facts.
 * The page design lives in components/CaseStudyLayout.tsx.
 */

/** A text link that opens an image full screen (same viewer as the page images). */
function ImageLink({ src, alt, width, height, whiteBackground, children }: { src: string; alt: string; width: number; height: number; whiteBackground?: boolean; children: ReactNode }) {
    return (
        <ZoomableImage
            src={src}
            alt={alt}
            width={width}
            height={height}
            trigger={children}
            whiteBackground={whiteBackground}
            triggerClassName="inline cursor-zoom-in text-gray-700 underline underline-offset-4 hover:text-gray-900"
        />
    )
}

const caseStudy: CaseStudy = {
    draft: false,

    // Summary
    company: "Fraser Health Authority",
    year: "2025",
    title: "ED Wait Times Website Redesign",
    problem: "High posted wait times were discouraging patients from visiting their nearest emergency site.",
    result: "A redesigned dashboard that shows wait times as a range with context, helping patients choose the right site with confidence.",
    role: "UX/UI Designer",
    timeline: "August – November 2025",
    team: "1 designer, 1 developer, 1 consultant",
    tools: "Figma, Figma Make",
    summaryLinks: [
        { label: "ED Wait Times demo", href: "https://foam-bask-50604902.figma.site" },
    ],
    hero: {
        src: "/edwtproject/edwtHeroImage.png",
        alt: "Final ED Wait Times designs on desktop and mobile",
        width: 4320,
        height: 1200,
    },

    // 01 · Problem & context
    context: "The ED Wait Times website, managed by Vancouver Coastal Health, shows estimated wait times for EDs and Urgent Primary Care Centres across BC’s Lower Mainland. Fraser Health leadership were concerned that its method of calculating and displaying wait times was unintentionally discouraging patients from visiting sites.",
    userProblem: "A single high number reads as a guaranteed delay, so patients avoid their local site. This number was showing the 90th percentile wait time",
    businessGoal: "Help patients make an informed decision about the site that best meets their needs, without making facilities look overwhelmed.",
    constraint: "The website is owned by VCH, so changes had to work within their existing data feed.",

    // 02 · My role
    owned: [
        "Speaking with users who had experience with the site during an emergency",
        "Created documentation such as a user flow, persona and journey map",
        "Wireframes, iterations, high-fidelity design, and a prototype",
    ],
    collaborated: [
        "Defining pain points with Fraser Health leadership and users of the tool",
        "Validating technical feasibility and data questions with the VCH technical team representative",
    ],

    // 03 · Process
    methods: [
        { method: "User interviews", why: "Understand how people read wait times during a real emergency" },
        { method: "Stakeholder sessions", why: "Surface FHA’s concerns about site avoidance" },
        { method: "Journey mapping", why: "Find where the 90th percentile number caused avoidance" },
        { method: "Wireframing & iteration", why: "Compare layouts for wait times and triage clarity" },
    ],
    keyInsight: "users misinterpret the 90th percentile as a guarantee rather than an estimate, and are forced to make high-stakes decisions in an emergency.",
    artifactLinks: [
        { label: "Persona", href: "/edwtproject/Persona.png" },
        { label: "User Journey Map", href: "/edwtproject/UJM.png" },
    ],

    // 04 · Key decisions & tradeoffs
    decisions: [
        {
            chose: "Show a range of wait times instead of a single 90th percentile number.",
            rejected: "Hiding the wait time entirely",
            why: "Patients still need a realistic expectation; removing the number would reduce trust and leave users clueless",
        },
        {
            chose: "Add an hourly trend graph based on historical wait time data.",
            rejected: "Real-time patient counts",
            why: "The data feed only supported historical averages which wouldn't be valuable for users to see.",
        },
        {
            chose: "Keep the design and visible information simple.",
            rejected: "Add a CTAS graph and a built-in CTAS calculator so users can assess severity",
            why: "The user group is massive, containing many levels of technical and clinical expertise. Reducing the cognitive load allows patients and their families to make clear and informed decisions.",
        },
    ],

    // 05 · Solution
    solutionImages: [            // Evolution: wireframes → iterations → final design (third: true = one same-height row)
        {
            src: "/edwtproject/Wireframes.png",
            alt: "ED Wait Times wireframes",
            width: 3967,
            height: 4145,
            third: true,
            caption: (
                <>
                    <strong className="text-gray-700">01 Wireframes.</strong> Layouts for wait times and triage, built from the{" "}
                    <ImageLink src="/edwtproject/Flowchart.png" alt="ED Wait Times user flow" width={4094} height={2360} whiteBackground>user flow</ImageLink>.
                </>
            ),
        },
        {
            src: "/edwtproject/Iterations.png",
            alt: "ED Wait Times design iterations",
            width: 7077,
            height: 3346,
            third: true,
            caption: <><strong className="text-gray-700">02 Iterations.</strong> Comparing layouts for wait times, trends and triage clarity.</>,
        },
        {
            src: "/edwtproject/finalhighfidesigns.png",
            alt: "Final high-fidelity designs of the redesigned ED Wait Times website",
            width: 1895,
            height: 1794,
            third: true,
            caption: (
                <>
                    <strong className="text-gray-700">03 Final design.</strong> Historical wait time ranges and an hourly trend graph.{" "}
                    <a href="https://foam-bask-50604902.figma.site" target="_blank" rel="noopener noreferrer" className="text-gray-700 underline underline-offset-4 hover:text-gray-900">Try the demo</a>
                </>
            ),
        },
    ],
    solutionNote: (
        <>
            <p className="mb-6">
                <strong className="text-gray-900">What changed.</strong>{" "}
                The{" "}
                <ImageLink src="/edwtproject/Current.png" alt="The current ED Wait Times website" width={3926} height={3768}>current site</ImageLink>{" "}
                showed a single 90th percentile number with little context. The redesign shows the 75th percentile number and a range of historical wait times instead,
                and adds an hourly trend graph based on previous wait time data.
            </p>
            <p>
                <strong className="text-gray-900">Working within VCH’s platform.</strong>{" "}
                The site is managed by Vancouver Coastal Health, so the designs were shaped around their existing data feed and handed off to their team.
            </p>
        </>
    ),

    // 06 · Outcomes & impact
    outcomes: [
        { value: "90th → 75th", label: "Revised number shown with a historical range, so it reads as an approximation rather than a guarantee" },
        { value: "Decreased Site Avoidance", label: "Patients less likely to avoid their nearest emergency department when given clearer insights" },
        { value: "0 New Data Sources", label: "The whole redesign runs on VCH's existing data feed, so it can launch without complex infrastructure" },
    ],
    outcomesNote: (
        <span className="block">
            <strong className="text-gray-700">Validation and its limits.</strong>{" "}
            These outcomes are perceived, not measured. They come from user interviews and feedback from Fraser Health
            leadership. The designs were handed off to Vancouver Coastal Health, so site choice and patient spread
            haven’t been tracked since.
        </span>
    ),

    // 07 · Reflection
    learned: "Improving an existing platform that people rely on during emergencies was fulfilling. Designing for urgency means designing for interpretation because an a number isn’t enough if people read it the wrong way.",
    differently: (
        <ul className="ml-5 list-disc space-y-2">
            <li>Usability-test the range and trend graph with patients before handoff.</li>
            <li>Agree on a baseline with VCH early, such as what the patient spread is like across sites today so the impact could be measured after launch.</li>
        </ul>
    ),
    nextSteps: (
        <ul className="ml-5 list-disc space-y-2">
            <li>Work with VCH to launch the redesign.</li>
            <li>Find a way to compare site choice before and after.</li>
            <li>Test with patients to see whether the range reads as an estimate rather than a guarantee.</li>
        </ul>
    ),

    // Other case studies
    related: [
        { title: "Pocket Watch", href: "/projects/pocketwatchproject", image: "/pocketwatchtn.png" },
        { title: "Critical Care Capacity Module", href: "/projects/criticalcareproject", image: "/criticalcarecapacitymoduletn.png" },
        { title: "Colintaire", href: "/projects/colintaireproject", image: "/colintairetn.png" },
    ],
}

export default function EDWTProjectPage() {
    return <CaseStudyLayout data={caseStudy} />
}
