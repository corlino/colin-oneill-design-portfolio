"use client"

import { CaseStudyLayout, type CaseStudy } from "@/components/CaseStudyLayout"

/*
 * COLINTAIRE case study, written from the "Colintaire case study" Claude Doc.
 * Anything left as "" shows as a yellow placeholder on the page.
 * Images live in /public/colintaireproject/ and are referenced as
 * "/colintaireproject/file.png", with the file's real pixel width and height.
 * Its homepage card is in the projects list in app/page.tsx.
 */

const caseStudy: CaseStudy = {
    draft: false,

    /* ================= SUMMARY ================= */
    company: "Personal Project",
    year: "2026",
    title: "Colintaire",
    problem: "The solitaire apps I played were funded by advertising, so every finished game ended with an ad I didn’t want to see.",
    result: "An ad-free solitaire game I designed and shipped solo. Five testers have played about 500 games, and I no longer use any other solitaire app.",
    role: "Product Designer and builder",
    timeline: "Designed and built Nov 2026; still being updated",
    team: "Solo, with AI for documentation and Claude Code for development",
    tools: "Figma, Claude Code, React, Vercel",
    summaryLinks: [
        { label: "Colintaire demo", href: "https://colintaire.vercel.app/" },
    ],
    hero: {
        src: "/colintaireproject/HeroImage.png",
        alt: "Colintaire screens: the game board, Appearance, a card opened full screen and Reshuffle",
        width: 4320,
        height: 1200,
    },

    /* ================= 01 · PROBLEM & CONTEXT ================= */
    context: (
        <>
            <span className="block mb-4">
                I like to play solitaire in quick succession: finish a game, deal another. The apps I used made their money from advertising, so an ad sat between me and every new deal. I was spending time looking at things I had no interest in when all I wanted was the next game.
            </span>
            <span className="block">
                I decided to design the version I wanted to play. Removing the ads was the starting point. It also gave me room to treat the cards as artwork and let players change how the game looks.
            </span>
        </>
    ),
    userProblem: "Players who want one more game have to sit through an ad first. The interruption lands at the moment they are most ready to keep playing.",
    goalLabel: "PRODUCT GOAL",
    businessGoal: "Let players go straight from one game to the next, in a game that looks good enough to come back to. Colintaire has no revenue target, so I looked at repeat play instead.",
    constraint: "A solo designer with no engineering team, fitting a full solitaire board on a phone held upright while keeping the cards large enough to show artwork.",

    /* ================= 02 · MY ROLE ================= */
    owned: [
        "The product idea, the problem framing and every design decision",
        "The board layout and the key screens in Figma that set the visual style",
        "The themes",
        "Testing with players, and deciding what to change from what I learned",
    ],
    collaborated: [
        "AI drafted the PRD, technical architecture document and style guide from my prompts",
        "Claude Code turned those documents and my Figma screens into a build plan, then wrote the code",
    ],

    /* ================= 03 · PROCESS ================= */
    methods: [
        { method: "Start from my own play", why: "Name what bothered me about the ad-supported apps I was using" },
        { method: "Key screens in Figma", why: "Settle the look and the layout before any code, so the style was shown and not just described" },
        { method: "Specs before code", why: "Give Claude Code a PRD, architecture document and style guide to build from" },
        { method: "Build plan", why: "Agree on the full scope and order of work before development started" },
        { method: "Test and iterate", why: "Watch where real players got stuck, then change the rules and the design" },
    ],
    keyInsight: "with no ads to make room for, the screen could belong to the cards. That made card size and artwork the priorities behind the layout.",

    /* ================= 04 · KEY DECISIONS & TRADEOFFS ================= */
    decisions: [
        {
            chose: "A five-column board. Five piles run across the top and grow down. The last two sit at the bottom and grow up.",
            rejected: "The standard layout, with all seven piles side by side.",
            why: "Seven columns on a phone make narrow cards, and I wanted the artwork to be seen. Five columns make each card about 45% wider on a typical phone, which is roughly double the area. The cards are easier to read, and the board looks like no other solitaire I had played. Tradeoff: it breaks a layout solitaire players already know, and two piles build in the opposite direction.",
        },
        {
            chose: "Customization in three separate parts: interface theme, card back and card faces. Players can mix them freely.",
            rejected: "Ship one fixed look, or bundle everything into preset themes.",
            why: "Artwork was the reason for the large cards, so players should be able to choose it. Three themes, two backs and two sets of faces give 12 combinations from seven pieces of art. Tradeoff: every new piece has to work with all the others, and detailed backgrounds compete with the cards. A dark overlay on each theme keeps the board readable.",
        },
    ],

    /* ================= 05 · SOLUTION ================= */
    solutionImages: [            // Evolution row: third: true = three in one row at the same height
        {
            src: "/colintaireproject/keyscreens.webp",
            alt: "Colintaire key screens in Figma: the game board, Appearance and New Game",
            width: 2000,
            height: 1236,
            third: true,
            caption: <><strong className="text-gray-700">01 Key screens.</strong> The board and visual style, designed in Figma.</>,
        },
        {
            src: "/colintaireproject/02.png",
            alt: "The Colintaire Appearance panel beside a set of illustrated card faces",
            width: 898,
            height: 779,
            third: true,
            caption: <><strong className="text-gray-700">02 Customization.</strong> Themes, card backs and card faces, chosen separately.</>,
        },
        {
            src: "/colintaireproject/03.png",
            alt: "The working Colintaire game in two themes, each with different card backs and faces",
            width: 473,
            height: 474,
            third: true,
            caption: (
                <>
                    <strong className="text-gray-700">03 Working game.</strong> Built from the specs and playable in the browser.{" "}
                    <a href="https://colintaire.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-gray-700 underline underline-offset-4 hover:text-gray-900">Try the demo</a>
                </>
            ),
        },
    ],
    solutionNote: (
        <>
            <p className="mb-6">
                <strong className="text-gray-900">How it plays.</strong>{" "}
                Colintaire opens straight onto a dealt board, with no sign-up and no ads. Players choose Classic scoring or Vegas, where a deal costs $52 in play money and each card moved to a foundation pays $5. Selecting a card turns the Appearance button into Inspect, which opens the card full screen so the artwork can be seen up close. Winners can submit their result to a leaderboard.
            </p>
            <p className="mb-6">
                <strong className="text-gray-900">How it was built.</strong>{" "}
                I wrote prompts for a PRD, a technical architecture document and a style guide, and paired them with my Figma screens. Claude Code used that set to write a build plan and then the game, a React web app hosted on Vercel. From there I tested, changed the design and the rules, and added themes.
            </p>
            <p>
                <strong className="text-gray-900">The documents behind it.</strong>
            </p>
        </>
    ),
    documents: [
        { label: "Product Requirements Document", href: "/colintaireproject/docs/Colintaire-PRD.pdf", meta: "PRD · PDF, 17 pages" },
        { label: "Technical Architecture Document", href: "/colintaireproject/docs/Colintaire-Technical-Architecture.pdf", meta: "TAD · PDF, 37 pages" },
        { label: "Style Guide", href: "/colintaireproject/docs/Colintaire-Style-Guide.pdf", meta: "Style guide · PDF, 22 pages" },
    ],

    /* ================= 06 · OUTCOMES & IMPACT ================= */
    outcomes: [
        { value: "~500 games", label: "Played so far, by my estimate" },
        { value: "2–3 daily players", label: "Out of a test group of about five" },
        { value: "0 other solitaire apps", label: "Colintaire replaced every one I used" },
    ],
    outcomesNote: (
        <>
            <div className="mb-3">
                <strong className="text-gray-700">What testing changed.</strong>
                <ul className="mt-2 mb-2 ml-5 list-disc space-y-1">
                    <li><strong className="text-gray-700">Getting stuck.</strong> Players who got stuck near the end of a game had no way back and had to start over, which frustrated them. I added three undos per game. I’m also trying out a reshuffle of the cards on the board in a separate test mode.</li>
                    <li><strong className="text-gray-700">Tied scores.</strong> The leaderboard ranked by score, then moves, then time. Many players reached the same top score of 725, so score told them nothing about who had played better. I made recovery cost points: 5 for an undo, 15 for taking a card back from a foundation and 50 for the test-mode reshuffle.</li>
                </ul>
                The two changes work together. Players can get themselves out of trouble, and a clean game is still worth more.
            </div>
            <span className="block">
                <strong className="text-gray-700">Validation and its limits.</strong>{" "}
                Five testers is a small group, and it includes a friend. The game and player counts are my estimates, not analytics. They show that people come back, but not yet how someone new handles the unusual layout.
            </span>
        </>
    ),

    /* ================= 07 · REFLECTION ================= */
    learned: "Rules are part of the experience. The scoring looked fine on paper, and the problem only showed once several people were on the same leaderboard. Fixing it meant changing what the game rewards, not how the screen looks.",
    differently: "Work out the range of possible scores before building the leaderboard, so ties show up in planning. I’d also track games played from the first day instead of estimating.",
    nextSteps: "Watch five people who have never seen Colintaire play their first game, to learn whether the two upward piles confuse them. Then check whether the new penalties have spread out the leaderboard.",

    /* ================= OTHER CASE STUDIES ================= */
    related: [
        { title: "Pocket Watch", href: "/projects/pocketwatchproject", image: "/pocketwatchtn.png" },
        { title: "Critical Care Capacity Module", href: "/projects/criticalcareproject", image: "/criticalcarecapacitymoduletn.png" },
        { title: "ED Wait Times Website Redesign", href: "/projects/edwtproject", image: "/edwttn.png" },
    ],
}

export default function ColintaireProjectPage() {
    return <CaseStudyLayout data={caseStudy} />
}
