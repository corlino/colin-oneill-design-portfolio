"use client"

import { CaseStudyLayout, Fill, type CaseStudy } from "@/components/CaseStudyLayout"

/*
 * BEAM BUDDY case study, converted from the original page
 * (archived at archive/old-layouts/beambuddyproject/page.tsx).
 * Anything wrapped in <Fill> is a suggested gap-filler: replace it with your own facts.
 */

const caseStudy: CaseStudy = {
    draft: true,

    // Summary
    company: "Simon Fraser University",
    year: "2023",
    title: "Beam Buddy",
    problem: "Flashlights are built for adults: too bulky, complex and fragile for young children who are afraid of the dark.",
    result: "A durable, easy-to-hold flashlight toy with a friendly, camera-inspired design that helps children aged 3–6 feel safe in the dark.",
    role: "Product Designer, 3D Designer, UX Researcher, Graphic Designer",
    timeline: "October – November",
    team: "2 designers: me and a classmate (UX Designer/Researcher)",
    tools: "Figma, Blender",
    hero: {
        src: "/beambuddyproject/beambuddyHeroImage.png",
        alt: "Beam Buddy flashlight toy",
        width: 4320,
        height: 1200,
    },

    // 01 · Problem & context
    context: "In one of my final university courses, a classmate and I were given the prompt: design a product that solves a problem for a child. We chose young children aged 3 to 6, and the problem of nyctophobia (fear of the dark).",
    userProblem: "Traditional flashlights are too bulky for small hands, have unintuitive switches, and break easily during play.",
    businessGoal: <Fill>e.g. Create a toy parents trust and children want to use every night.</Fill>,
    constraint: <Fill>One sentence on the specific constraint, e.g. a two-person team with a few weeks to go from prompt to final 3D design.</Fill>,

    // 02 · My role
    owned: [
        "Product and 3D design in Blender",
        "Graphic design, including the poster",
        "Sketching and iterating on the form",
    ],
    collaborated: [
        "UX research and the persona, with my classmate",
        "Gathering first impressions on early sketches, with my classmate",
    ],

    // 03 · Process
    methods: [
        { method: "Competitor review", why: "See why existing flashlights don’t work for small children" },
        { method: "Persona", why: "Keep a 3–6 year old’s hands, abilities and fears at the centre" },
        { method: "Sketching", why: "Explore forms and interactions quickly" },
        { method: "User feedback", why: "Get first impressions on early designs before committing to 3D" },
        { method: "3D modelling", why: "Refine the form, materials and final look in Blender" },
    ],
    keyInsight: "first impressions showed our early designs felt too sharp, and the toy was too small: easy to drop and easy to misplace.",
    artifactLinks: [
        { label: "Persona", href: "/beambuddyproject/persona.png" },
        { label: "Competitor review", href: "/beambuddyproject/competition.png" },
        { label: "Poster", href: "/beambuddyproject/beambuddyposter.png" },
    ],

    // 04 · Key decisions & tradeoffs
    decisions: [
        {
            chose: "Scale up the design and smooth every edge.",
            rejected: "Our initial smaller, sharper sketches.",
            why: "Users felt they looked too sharp, and the small size was easy for kids to drop and misplace.",
        },
        {
            chose: "A single, intuitive on/off button that’s easy to reach.",
            rejected: "The complex switches and interactions of adult flashlights.",
            why: "Children aged 3–6 need to work it on their own, in the dark.",
        },
        {
            chose: "Durable, child-safe materials: rubber, plastic and polycarbonate.",
            rejected: <Fill>e.g. Lighter or cheaper materials</Fill>,
            why: "Fragile materials are more likely to break during play, and the right materials matter for both appeal and durability.",
        },
    ],

    // 05 · Solution
    solutionImages: [
        { src: "/beambuddyproject/initialsketch.png", alt: "Initial Beam Buddy sketches", width: 1030, height: 852, half: true, caption: "Early sketches: users found them too sharp and too small" },
        { src: "/beambuddyproject/initialsketch3.png", alt: "Initial Beam Buddy sketches", width: 940, height: 1272, half: true, caption: "Exploring forms before scaling up" },
        { src: "/beambuddyproject/initialsketch2.png", alt: "Refined Beam Buddy sketch", width: 1093, height: 1535, half: true, caption: "Refined: larger, smoother, easy to hold in small hands" },
        { src: "/beambuddyproject/interactiondiagram.png", alt: "Beam Buddy interaction diagram", width: 1090, height: 696, half: true, caption: "A simple, accessible on/off interaction" },
        { src: "/beambuddyproject/beambuddy-3d1.png", alt: "Final Beam Buddy 3D design", width: 1920, height: 1080, caption: "The final design: camera-inspired, high-contrast components and a friendly look" },
        { src: "/beambuddyproject/beambuddygif.gif", alt: "Beam Buddy 3D animation", width: 1920, height: 1080, caption: "Beam Buddy in 3D" },
    ],

    // 06 · Outcomes & impact
    outcomes: [
        { value: <Fill>↑ metric</Fill>, label: "Nighttime comfort for adventurous children with nyctophobia (projected)" },
        { value: <Fill>↑ metric</Fill>, label: "Creative engagement and interest in the arts (projected)" },
        { value: <Fill>↑ metric</Fill>, label: "Positive parent perception and word-of-mouth interest (projected)" },
    ],
    outcomesNote: "These are projected results from a school project. If you have class feedback or grades that show the impact, add them here.",

    // 07 · Reflection
    learned: "Designing for children needs extra attention to ergonomics, safety and aesthetic. Picking the right materials is especially important for both appeal and durability.",
    differently: "I’d drop the goal of inspiring an interest in photography. It seemed less likely as we progressed, and a child who takes up photography after playing with Beam Buddy may just be a coincidence.",

    // Other case studies
    related: [
        { title: "Pleach App", href: "/projects/pleachproject", image: "/pleachtn.png" },
        { title: "ED Wait Times Website Redesign", href: "/projects/edwtproject", image: "/edwttn.png" },
    ],
}

export default function BeamBuddyProjectPage() {
    return <CaseStudyLayout data={caseStudy} />
}
