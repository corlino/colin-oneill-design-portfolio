"use client"

import { CaseStudyLayout, type CaseStudy } from "@/components/CaseStudyLayout"

/*
 * BLANK CASE STUDY TEMPLATE
 * ---------------------------------------------------------------------------
 * How to use it for a new project:
 *   1. Copy this folder (app/projects/templatecasestudy) and rename the copy,
 *      e.g. app/projects/myprojectname. The page will be at /projects/myprojectname.
 *   2. Fill in the fields below. Anything left as "" shows as a yellow
 *      placeholder on the page, so you can see what's still missing.
 *   3. Put the project's images in /public (e.g. /public/myprojectname/) and
 *      reference them as "/myprojectname/file.png".
 *      Image width/height must be the file's real pixel size
 *      (on a Mac: right-click the file > Get Info > More Info > Dimensions).
 *   4. Add or remove rows in any list (owned, methods, decisions, solutionImages,
 *      outcomes...) by copying or deleting a { ... } line.
 *   5. When everything is filled in, set draft: false to hide the yellow banner.
 *   6. To show it on the homepage, add a card for it to the projects list in app/page.tsx.
 *
 * The page design lives in components/CaseStudyLayout.tsx, so every case study
 * made from this template stays consistent.
 */

const caseStudy: CaseStudy = {
    draft: true,                 // set to false when finished

    /* ================= SUMMARY (top of page, 30-second read) ================= */
    company: "",                 // e.g. "Fraser Health Authority" or "Personal Project"
    year: "",                    // e.g. "2025"
    title: "",                   // project title
    problem: "",                 // one-line problem
    result: "",                  // one-line result
    role: "",                    // e.g. "Product Designer"
    timeline: "",                // e.g. "January – June"
    team: "",                    // who you worked with, e.g. "1 PM, 3 engineers, 1 data scientist"
    tools: "",                   // e.g. "Figma, Miro"
    hero: {                      // image of the final work
        src: "",                 // e.g. "/myprojectname/hero.png"
        alt: "",                 // describe the image
        width: 1600,             // real pixel width of the file
        height: 900,             // real pixel height of the file
    },

    /* ================= 01 · PROBLEM & CONTEXT ================= */
    context: "",                 // short paragraph: what the product is, who it's for, why this work happened
    userProblem: "",             // what users struggle with
    businessGoal: "",            // what the business needs
    constraint: "",              // ONE sentence: the specific constraint you designed within

    /* ================= 02 · MY ROLE ================= */
    owned: [                     // things you owned outright
        "",
        "",
        "",
    ],
    collaborated: [              // things you did with others (say who)
        "",
        "",
    ],

    /* ================= 03 · PROCESS (keep under ~200 words) ================= */
    methods: [                   // only methods that actually shaped the design
        { method: "", why: "" },
        { method: "", why: "" },
        { method: "", why: "" },
    ],
    keyInsight: "",              // the finding that shaped the design
    artifactLinks: [             // optional: open in a new tab. Delete rows you don't need.
        { label: "Persona", href: "" },               // e.g. "/myprojectname/persona.png"
        { label: "User Journey Map", href: "" },
    ],

    /* ================= 04 · KEY DECISIONS & TRADEOFFS ================= */
    decisions: [                 // for each big choice: what you chose, what you didn't, and why
        { chose: "", rejected: "", why: "" },
        { chose: "", rejected: "", why: "" },
        { chose: "", rejected: "", why: "" },
    ],

    /* ================= 05 · SOLUTION ================= */
    solutionImages: [            // half: true = half width (two in a row); remove half for full width
        { src: "", alt: "Before", width: 1600, height: 1200, half: true, caption: "" },
        { src: "", alt: "After", width: 1600, height: 1200, half: true, caption: "" },
        { src: "", alt: "Final designs", width: 1600, height: 900, caption: "" },
    ],

    /* ================= 06 · OUTCOMES & IMPACT ================= */
    outcomes: [                  // value: e.g. "+24%", "2× faster", "↑ findability"
        { value: "", label: "" },
        { value: "", label: "" },
        { value: "", label: "" },
    ],
    outcomesNote: "Under NDA or not yet measured? Describe the direction and size of the change instead of exact numbers.",   // optional; delete this line to hide

    /* ================= 07 · REFLECTION ================= */
    learned: "",                 // what you learned
    differently: "",             // what you'd do differently

    /* ================= OTHER CASE STUDIES (bottom of page) ================= */
    related: [                   // e.g. { title: "Pocket Watch", href: "/projects/pocketwatchproject", image: "/pocketwatchtn.png" }
        { title: "", href: "", image: "" },
        { title: "", href: "", image: "" },
    ],
}

export default function TemplateCaseStudyPage() {
    return <CaseStudyLayout data={caseStudy} />
}
