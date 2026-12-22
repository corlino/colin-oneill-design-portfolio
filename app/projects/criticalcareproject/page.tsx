"use client"

import { CaseStudyLayout, type CaseStudy } from "@/components/CaseStudyLayout"

/*
 * CRITICAL CARE CAPACITY MODULE case study, written from the
 * "Critical Care Module Case Study" PDF, with the same fields as the Pocket Watch page.
 * Anything left as "" shows as a yellow placeholder on the page.
 * Images live in /public/criticalcarecapacitymodule/ and are referenced as
 * "/criticalcarecapacitymodule/file.png", with the file's real pixel width and height.
 * When it's finished, set draft: false, then add a card for it to the
 * projects list in app/page.tsx to show it on the homepage.
 */

const caseStudy: CaseStudy = {
    draft: false,

    /* ================= SUMMARY ================= */
    company: "Fraser Health",
    year: "2026",
    title: "Critical Care Capacity Module",
    problem: "The legacy method for data intake of critical care patients was slow and running on an outdated technical stack that caused slow speeds and lacked provincially required input fields.",
    result: "The new and improved Critical Care Capacity module added fields that aligned with provincial reporting requirements and a more efficient user experience that cut the time needed for clinical staff to input data.",
    role: "UX Designer & Researcher",
    timeline: "September 2026 – January 2027",
    team: "2 developers",
    tools: "Figma, Figma Make, Claude Code",
    summaryLinks: [
        { label: "Critical Care Capacity Module prototype", href: "https://mower-medium-48465596.figma.site/" },
    ],
    hero: {
        src: "/criticalcarecapacitymodule/CriticalCareHeroImage.png",
        alt: "Critical Care Capacity Module key screens",
        width: 4320,
        height: 1200,
    },

    /* ================= 01 · PROBLEM & CONTEXT ================= */
    context: (
        <>
            <span className="block mb-4">
                Critical Care Charge Nurses or Clinical Nurse Specialists spend much of their 12 hour shifts interacting with
                high-acuity patients and updating their families. Every shift they need to put aside some time away from
                patients to document the number of patients seen during the shift. Administrative tasks like this push
                clinical staff away from being with patients, especially when working on outdated tools with ridiculously
                long loading times.
            </span>
            <span className="block mb-4">
                The Critical Care Capacity form is previously what these nurses used to fill in the data from the shift, and
                negative feedback was always received about how long the page would take to load. Additionally, provincially
                mandated fields have always been missing from Fraser Health’s data ecosystem and would traditionally be
                documented on a request basis.
            </span>
            <span className="block">
                The users of this tool were facing changes in their workflow that not only added a few more input fields, but
                also required them to document patients twice daily as opposed to previously once a day. It was noted by a
                user that “...dealing with additional administrative work with a tool that is already notoriously slow,
                really just adds to the fatigue of the work.”
            </span>
        </>
    ),
    userProblem: "Nurses have noted that their experiences inputting Critical Care data have been time-consuming with the current tool. Additionally their workflow will now face new required fields, and will need to be captured twice a day.",
    businessGoal: "The end result should be hosted on a platform that uses a modern tech stack and should include an enhanced user experience to accommodate the additional work required to complete this task.",
    constraint: "Speaking with users in a timely manner has proven to be a difficult task because of the same reason we’re building this tool: the staff are constantly busy with patients and other tasks.",

    /* ================= 02 · MY ROLE ================= */
    owned: [
        "Conducting research with our stakeholders to understand process, user needs, and workflow",
        "Presenting solutions to Critical Care leadership",
        "Creating wireframes, visual reference materials, high-fidelity designs, and prototypes",
    ],
    collaborated: [
        "Collaborating with our Critical Care stakeholders, they produced an ideal solution that they were looking for",
        "Utilizing Figma Make to develop a prototype based on my designs, which was used for testing purposes",
    ],

    /* ================= 03 · PROCESS ================= */
    methods: [
        { method: "Legacy tool review", why: "Was given access to the current tool to evaluate the components and layout" },
        { method: "Research", why: "By speaking with nurses who input data into the current solution I was able to understand the user needs, and by speaking with Critical Care leadership I was able to understand business needs" },
        { method: "Wireframes", why: "Creating initial designs helped visualize the solution for leaders not aware of the changes that would be coming to their teams’ workflow" },
        { method: "Documentation and design", why: "By consolidating research into a persona and user flow chart, we were able to further inform iterations of the design" },
        { method: "Prototype, iterations and testing", why: "Creating a prototype with AI allowed us to evaluate design assumptions, data collection, and overall user experience quickly" },
    ],
    keyInsight: "it’s important to understand that these changes are required by the province, and making this experience as seamless as possible is the one way we can reduce documentation fatigue. Twice-daily entry is only sustainable if nurses can reuse the previous shift’s numbers when they haven’t changed.",
    artifactLinks: [
        { label: "Persona", href: "/criticalcarecapacitymodule/persona.png" },
        { label: "User Flow Chart", href: "/criticalcarecapacitymodule/userflow.png" },
    ],

    /* ================= 04 · KEY DECISIONS & TRADEOFFS ================= */
    decisions: [
        {
            chose: "To redesign the form in a way that is considerate of the users’ time.",
            rejected: "Reinvent the same form.",
            why: "The form moves from once to twice daily, and nurses already described the old tool as a source of fatigue. Recreating it with the same design would have doubled that burden.",
        },
        {
            chose: "One-click reuse of the previous shift’s numbers by field.",
            rejected: "Require nurses to re-enter every field that hasn’t changed each shift.",
            why: "Documentation doubles to twice a day, and the numbers often stay the same between shifts. Letting a user click once through each input is the fastest way to accurately report numbers that haven’t changed.",
        },
        {
            chose: "Collapsible form sections.",
            rejected: "Force users to view the whole form.",
            why: "Since our users have varying permissions, roles can be assigned to users to grant them editing or viewing access to specific sections of the form. By giving users the option to close parts of the form that are irrelevant to them, they can reduce the amount of information they’re seeing and stay focused on what they’re documenting.",
        },
    ],

    /* ================= 05 · SOLUTION ================= */
    solutionImages: [            // Evolution row: third: true = three in one row at the same height
        {
            src: "/criticalcarecapacitymodule/wireframe.png",
            alt: "Critical Care Capacity Module wireframes of the form in desktop view",
            width: 3071,
            height: 1941,
            third: true,
            caption: <><strong className="text-gray-700">01 Wireframes.</strong> Initial layouts used to walk Critical Care leaders through the coming workflow changes.</>,
        },
        {
            src: "/criticalcarecapacitymodule/hifidelitydesign.png",
            alt: "Critical Care Capacity Module high-fidelity designs on desktop and mobile, with collapsible sections and previous-shift values",
            width: 3209,
            height: 3373,
            third: true,
            caption: <><strong className="text-gray-700">02 High fidelity.</strong> The form with the new provincially required fields and one-click reuse of the previous shift’s numbers.</>,
        },
        {
            src: "/criticalcarecapacitymodule/prototype.png",
            alt: "Critical Care Capacity Module interactive prototype on desktop and mobile",
            width: 1602,
            height: 1786,
            third: true,
            caption: (
                <>
                    <strong className="text-gray-700">03 Prototype.</strong> Interactive prototype built in Figma Make and used for testing.{" "}
                    <a href="https://mower-medium-48465596.figma.site/" target="_blank" rel="noopener noreferrer" className="text-gray-700 underline underline-offset-4 hover:text-gray-900">Try the prototype</a>
                </>
            ),
        },
    ],
    solutionNote: (
        <>
            <p className="mb-6">
                <strong className="text-gray-900">How it was built.</strong>{" "}
                I designed the screens in Figma, then used Figma Make to turn those designs into a prototype. The prototype let
                us evaluate design assumptions, data collection, and the overall user experience quickly.
            </p>
            <p>
                <strong className="text-gray-900">The documents behind it.</strong>{" "}
                Research was consolidated into a persona and a user flow chart, which informed each round of design iterations.
            </p>
        </>
    ),

    /* ================= 06 · OUTCOMES & IMPACT ================= */
    outcomes: [
        { value: "One-click reuse", label: "Users can carry the previous shift’s numbers forward in a single click when a field hasn’t changed" },
        { value: "Provincially required fields", label: "Mandated reporting fields are captured in the form instead of being put together on a request basis" },
        { value: "Faster experience", label: "The form moves off the outdated stack behind the slow load times users were consistently complaining about" },
    ],
    outcomesNote: (
        <>
            <div className="mb-3">
                <strong className="text-gray-700">What testing and daily use changed.</strong>
                <ul className="mt-2 ml-5 list-disc space-y-1">
                    <li>An initial design found that users clicking through up and down arrows could be missed because they were too small. A plus and minus was changed for number inputs to increase the size of the button and make it easier to change the number.</li>
                    <li>Additional fields were added to the form, increasing the number of questions displayed on the page. This made the experience feel overwhelming for users. Allowing sections to be collapsed helps reduce visual clutter and lets users focus on only the information they need.</li>
                </ul>
            </div>
            <span className="block">
                <strong className="text-gray-700">Validation and its limits.</strong>{" "}
                The updated tool has already been well-received, and users are truly grateful about how much faster the tool
                operates. Quantifying the direct impact of these changes on patient care is challenging. However, if we can
                demonstrate that users are able to complete their work more efficiently, then the changes will have achieved the
                intended business objective.
            </span>
        </>
    ),

    /* ================= 07 · REFLECTION ================= */
    learned: "Clinical staff are constantly busy with patients, so they are hard to reach. A quick prototype let us test assumptions without depending on scarce interview time.",
    differently: "I would capture baseline timing on the legacy form before designing anything. Efficiency is the business objective, and without a before number it is hard to show how much time the redesign saves. I would also test small controls, like the number inputs, in the wireframes instead of finding the tiny arrows later in the prototype.",
    nextSteps: "Measure how long nurses take to complete the new form and compare it to the legacy tool. Keep collecting feedback from Critical Care nurses and leadership, and fold it into further iterations with the developers.",

    /* ================= OTHER CASE STUDIES ================= */
    related: [
        { title: "ED Wait Times Website Redesign", href: "/projects/edwtproject", image: "/edwttn.png" },
        { title: "Pocket Watch", href: "/projects/pocketwatchproject", image: "/pocketwatchtn.png" },
        { title: "Colintaire", href: "/projects/colintaireproject", image: "/colintairetn.png" },
    ],
}

export default function CriticalCareProjectPage() {
    return <CaseStudyLayout data={caseStudy} />
}
