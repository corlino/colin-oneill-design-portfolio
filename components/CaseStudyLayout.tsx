"use client"

import Image from "next/image"
import Link from "next/link"
import { Fragment, useEffect, useState, type ReactNode } from "react"
import { ArrowLeft, ArrowUp, ArrowUpRight, ImageIcon } from "lucide-react"
import { ZoomableImage } from "@/components/ZoomableImage"

/* ------------------------------------------------------------------ */
/* Types: every input the case study page uses                         */
/* ------------------------------------------------------------------ */

/** Any text field. Leave as "" and the page shows a highlighted placeholder. */
type Text = ReactNode

export type CaseStudyImage = {
    src: string          // e.g. "/edwtproject/New.png" (file in /public). "" shows an empty image slot.
    alt: string          // describes the image for screen readers
    width: number        // the image file's real pixel width
    height: number       // the image file's real pixel height
    caption?: Text
    half?: boolean       // Solution images only: true = half width (pairs sit side by side)
}

export type CaseStudy = {
    /** Shows the yellow "placeholder" banner at the top. Set to false when finished. */
    draft: boolean

    // 1. Summary
    company: Text
    year: Text
    title: Text
    problem: Text               // one line
    result: Text                // one line
    role: Text
    timeline: Text
    team: Text
    tools: Text
    hero: CaseStudyImage

    // 01 · Problem & context
    context: Text               // short paragraph
    userProblem: Text
    businessGoal: Text
    constraint: Text            // one sentence: the specific constraint you designed within

    // 02 · My role
    owned: Text[]
    collaborated: Text[]

    // 03 · Process (keep under ~200 words)
    methods: { method: Text; why: Text }[]
    keyInsight: Text
    artifactLinks: { label: string; href: string }[]   // e.g. persona, journey map (opens in a new tab)

    // 04 · Key decisions & tradeoffs
    decisions: { chose: Text; rejected: Text; why: Text }[]

    // 05 · Solution
    solutionImages: CaseStudyImage[]

    // 06 · Outcomes & impact
    outcomes: { value: Text; label: Text }[]
    outcomesNote?: Text

    // 07 · Reflection
    learned: Text
    differently: Text

    // Other case studies (bottom of page)
    related: { title: string; href: string; image: string }[]
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const sections = [
    { id: "problem", label: "Problem & context", heading: "Problem & context" },
    { id: "role", label: "My role", heading: "My role" },
    { id: "process", label: "Process", heading: "Process" },
    { id: "decisions", label: "Key decisions", heading: "Key decisions & tradeoffs" },
    { id: "solution", label: "Solution", heading: "Solution" },
    { id: "outcomes", label: "Outcomes", heading: "Outcomes & impact" },
    { id: "reflection", label: "Reflection", heading: "Reflection" },
]

const num = (i: number) => String(i + 1).padStart(2, "0")

/** Highlights placeholder text that still needs your real content. */
export function Fill({ children }: { children: ReactNode }) {
    return (
        <span className="rounded bg-amber-100 px-1 text-amber-900 decoration-amber-400 underline decoration-dashed underline-offset-4">
            {children}
        </span>
    )
}

/** Shows the value, or a highlighted placeholder when it's still blank. */
function T({ v, ph }: { v: Text; ph: string }) {
    if (v === "" || v === null || v === undefined) return <Fill>{ph}</Fill>
    return <>{v}</>
}

function SectionHeading({ children }: { children: ReactNode }) {
    return (
        <h2 className="mb-8 text-3xl font-bold tracking-wide text-gray-900 uppercase">{children}</h2>
    )
}

/** Zoomable image, or a dashed empty slot when src is blank. */
function Picture({ img, sizes, className, priority }: { img: CaseStudyImage; sizes: string; className: string; priority?: boolean }) {
    if (!img.src) {
        return (
            <div className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-amber-300 bg-amber-50 text-amber-900">
                <ImageIcon className="h-8 w-8" />
                <span className="text-sm">Add image: {img.alt || "image path, alt text, width and height"}</span>
            </div>
        )
    }
    return (
        <ZoomableImage
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            sizes={sizes}
            className={className}
            priority={priority}
        />
    )
}

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

export function CaseStudyLayout({ data: d }: { data: CaseStudy }) {
    const [active, setActive] = useState(sections[0].id)

    // Highlight the section currently in view in the side navigation
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.filter((e) => e.isIntersecting)
                if (visible.length) setActive(visible[0].target.id)
            },
            { rootMargin: "-30% 0px -60% 0px" }
        )
        sections.forEach((s) => {
            const el = document.getElementById(s.id)
            if (el) observer.observe(el)
        })
        return () => observer.disconnect()
    }, [])

    const heading = (id: string) => {
        const i = sections.findIndex((s) => s.id === id)
        return `${num(i)} · ${sections[i].heading}`
    }

    return (
        <div className="bg-white min-h-screen">

            <div className="fixed inset-0 z-50 pointer-events-none">
                <Image
                    src="/texture4.png"
                    alt="Subtle texture overlay"
                    fill
                    className="object-cover opacity-5"
                    priority
                />
            </div>

            {/* Navigation */}
            <nav className="sticky top-0 left-0 right-0 z-40 px-8 relative backdrop-blur-md border-b border-gray-100">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/80 via-white/60 to-white/40" />

                <div className="relative max-w-8xl mx-auto py-3">
                    <div className="flex items-center justify-between">
                        <Link
                            href="/"
                            className="flex items-center space-x-3 transform transition-transform duration-200 hover:scale-110"
                        >
                            <div className="w-16 h-16 rounded-full overflow-hidden">
                                <Image
                                    src="/Logo.png?height=32&width=32"
                                    alt="Logo"
                                    width={32}
                                    height={32}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <span className="text-xl font-medium text-gray-900">
                                Colin O&apos;Neill
                            </span>
                        </Link>

                        <a
                            href="#top"
                            className="inline-flex items-center text-xl font-medium text-gray-600 hover:text-gray-900 transform hover:scale-110 transition-transform duration-200 px-3 py-2 rounded-md"
                        >
                            <ArrowUp className="h-4 w-4" />
                            <span className="ml-2 hidden md:inline">Back to Top</span>
                        </a>
                    </div>
                </div>
            </nav>

            {/* Placeholder legend: shown while draft is true */}
            <div id="top">
                {d.draft && (
                    <div className="bg-amber-50 border-b border-amber-100 px-8 py-3 text-sm text-amber-900 text-center">
                        Sample layout. <Fill>Highlighted text</Fill> is placeholder content to replace.
                    </div>
                )}
            </div>

            {/* ============ SUMMARY (30-second read) ============ */}
            <header className="max-w-7xl mx-auto px-8 pt-10 pb-12">
                <Link
                    href="/#work"
                    className="group mb-8 inline-flex items-center gap-2 text-base font-medium text-gray-600 hover:text-gray-900 transition-colors"
                >
                    <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
                    Back to work
                </Link>
                <div className="text-gray-500 text-lg mb-4">
                    <T v={d.company} ph="Company" /> • <T v={d.year} ph="Year" />
                </div>
                <h1 className="text-4xl md:text-6xl font-semibold text-gray-900 leading-tight mb-10 max-w-4xl">
                    <T v={d.title} ph="Project title" />
                </h1>

                <div className="grid lg:grid-cols-12 gap-10 items-start">
                    {/* Problem → Result */}
                    <div className="lg:col-span-7 space-y-6">
                        <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
                            <div className="text-xs font-semibold tracking-widest text-gray-500 mb-2">PROBLEM</div>
                            <p className="text-xl text-gray-900 leading-snug">
                                <T v={d.problem} ph="One-line problem" />
                            </p>
                        </div>
                        <div className="rounded-xl border border-gray-900 bg-gray-900 p-6 text-white">
                            <div className="text-xs font-semibold tracking-widest text-gray-400 mb-2">RESULT</div>
                            <p className="text-xl leading-snug">
                                <T v={d.result} ph="One-line result" />
                            </p>
                        </div>
                    </div>

                    {/* Quick facts */}
                    <dl className="lg:col-span-5 grid grid-cols-2 gap-x-6 gap-y-6 rounded-xl border border-gray-200 p-6 text-lg">
                        {[
                            ["Role", d.role],
                            ["Timeline", d.timeline],
                            ["Team", d.team],
                            ["Tools", d.tools],
                        ].map(([label, value]) => (
                            <div key={label as string}>
                                <dt className="text-sm text-gray-400">{label}</dt>
                                <dd className="font-medium text-gray-900"><T v={value} ph={label as string} /></dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </header>

            {/* Hero image of the final work */}
            <div className="max-w-7xl mx-auto px-8 mb-20">
                <Picture img={d.hero} sizes="(min-width: 1280px) 1216px, 100vw" className="w-full h-auto rounded-xl" priority />
            </div>

            {/* ============ BODY: sticky section nav + content ============ */}
            <div className="max-w-7xl mx-auto px-8 pb-20 grid lg:grid-cols-12 gap-12">

                <aside className="hidden lg:block lg:col-span-3">
                    <nav aria-label="Case study sections" className="sticky top-32 space-y-1 border-l border-gray-200">
                        {sections.map((s, i) => (
                            <a
                                key={s.id}
                                href={`#${s.id}`}
                                className={`block -ml-px border-l-2 pl-4 py-1.5 text-base transition-colors ${active === s.id
                                    ? "border-[#47C7F0] text-gray-900 font-medium"
                                    : "border-transparent text-gray-500 hover:text-gray-900"
                                    }`}
                            >
                                <span className="text-gray-400 mr-2">{num(i)}</span>
                                {s.label}
                            </a>
                        ))}
                    </nav>
                </aside>

                <main className="lg:col-span-9 space-y-40">

                    {/* ============ 01 · PROBLEM & CONTEXT ============ */}
                    <section id="problem" className="scroll-mt-32">
                        <SectionHeading>{heading("problem")}</SectionHeading>
                        <p className="text-lg text-gray-700 leading-relaxed mb-8 max-w-3xl">
                            <T v={d.context} ph="Short paragraph of context: what the product is, who it's for, and why this work happened." />
                        </p>
                        <div className="grid md:grid-cols-3 gap-4">
                            {[
                                ["USER PROBLEM", d.userProblem, "What users struggle with"],
                                ["BUSINESS GOAL", d.businessGoal, "What the business needs"],
                                ["CONSTRAINT", d.constraint, "One sentence on the specific constraint you designed within"],
                            ].map(([label, value, ph]) => (
                                <div key={label as string} className="rounded-xl border border-gray-200 p-5">
                                    <div className="text-xs font-semibold tracking-widest text-gray-500 mb-2">{label}</div>
                                    <p className="text-gray-700"><T v={value} ph={ph as string} /></p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ============ 02 · MY ROLE ============ */}
                    <section id="role" className="scroll-mt-32">
                        <SectionHeading>{heading("role")}</SectionHeading>
                        <div className="grid md:grid-cols-2 gap-10">
                            {[
                                ["I owned", d.owned, "Something you owned"],
                                ["I collaborated on", d.collaborated, "Something you did with others, and who"],
                            ].map(([label, items, ph]) => (
                                <div key={label as string}>
                                    <h4 className="text-lg font-semibold text-gray-900 mb-3">{label as string}</h4>
                                    <ul className="text-lg text-gray-700 list-disc ml-5 space-y-2">
                                        {(items as Text[]).map((item, i) => (
                                            <li key={i}><T v={item} ph={ph as string} /></li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ============ 03 · PROCESS (under ~200 words) ============ */}
                    <section id="process" className="scroll-mt-32">
                        <SectionHeading>{heading("process")}</SectionHeading>
                        <div className="grid md:grid-cols-5 gap-10 items-start">
                            <div className="md:col-span-3 overflow-hidden rounded-xl border border-gray-200">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50 text-sm text-gray-500">
                                        <tr>
                                            <th className="px-5 py-3 font-medium">Method</th>
                                            <th className="px-5 py-3 font-medium">Why</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200 text-gray-700">
                                        {d.methods.map((m, i) => (
                                            <tr key={i}>
                                                <td className="px-5 py-4 font-medium text-gray-900"><T v={m.method} ph="Method" /></td>
                                                <td className="px-5 py-4"><T v={m.why} ph="Why you used it" /></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="md:col-span-2 space-y-4">
                                <p className="text-lg text-gray-700 leading-relaxed">
                                    <strong>Key insight:</strong> <T v={d.keyInsight} ph="The finding that shaped the design" />
                                </p>
                                {d.artifactLinks.length > 0 && (
                                    <div className="flex flex-wrap gap-3">
                                        {d.artifactLinks.map((a, i) =>
                                            a.href ? (
                                                <a key={i} href={a.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-2 text-gray-700 hover:bg-gray-50">
                                                    <ArrowUpRight size={16} /> {a.label}
                                                </a>
                                            ) : (
                                                <Fill key={i}>{a.label || "Link"}: add file path</Fill>
                                            )
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </section>

                    {/* ============ 04 · KEY DECISIONS & TRADEOFFS ============ */}
                    <section id="decisions" className="scroll-mt-32">
                        <SectionHeading>{heading("decisions")}</SectionHeading>
                        <div className="space-y-6">
                            {d.decisions.map((dec, i) => (
                                <div key={i} className="grid md:grid-cols-12 gap-6 rounded-xl border border-gray-200 p-6">
                                    <div className="md:col-span-1 text-xs font-semibold tracking-wider text-gray-400 pt-1">{num(i)}</div>
                                    <div className="md:col-span-5">
                                        <div className="text-xs font-semibold tracking-widest text-[#1a8db3] mb-2">I CHOSE</div>
                                        <p className="text-lg text-gray-900"><T v={dec.chose} ph="The decision you made" /></p>
                                    </div>
                                    <div className="md:col-span-6 space-y-4 md:border-l md:border-gray-200 md:pl-6">
                                        <div>
                                            <div className="text-xs font-semibold tracking-widest text-gray-500 mb-1">WHAT I DIDN’T DO</div>
                                            <p className="text-gray-700"><T v={dec.rejected} ph="The alternative you rejected" /></p>
                                        </div>
                                        <div>
                                            <div className="text-xs font-semibold tracking-widest text-gray-500 mb-1">WHY</div>
                                            <p className="text-gray-700"><T v={dec.why} ph="The constraint that ruled it out" /></p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ============ 05 · SOLUTION ============ */}
                    <section id="solution" className="scroll-mt-32">
                        <SectionHeading>{heading("solution")}</SectionHeading>
                        <div className="grid md:grid-cols-2 gap-6">
                            {d.solutionImages.map((img, i) => (
                                <figure key={i} className={`space-y-3 ${img.half ? "" : "md:col-span-2"}`}>
                                    <Picture
                                        img={img}
                                        sizes={img.half ? "(min-width: 1024px) 450px, 100vw" : "(min-width: 1280px) 900px, 100vw"}
                                        className={`w-full h-auto rounded-xl ${img.half ? "border border-gray-100" : ""}`}
                                    />
                                    {img.caption !== undefined && (
                                        <figcaption className="text-sm text-gray-500"><T v={img.caption} ph="Caption" /></figcaption>
                                    )}
                                </figure>
                            ))}
                        </div>
                    </section>

                    {/* ============ 06 · OUTCOMES & IMPACT ============ */}
                    <section id="outcomes" className="scroll-mt-32">
                        <SectionHeading>{heading("outcomes")}</SectionHeading>
                        <div className="grid md:grid-cols-3 gap-4 mb-6">
                            {d.outcomes.map((o, i) => (
                                <div key={i} className="rounded-xl bg-gray-50 border border-gray-200 p-6">
                                    <div className="text-3xl font-semibold text-gray-900 mb-2"><T v={o.value} ph="↑ metric" /></div>
                                    <p className="text-gray-700"><T v={o.label} ph="What it measures" /></p>
                                </div>
                            ))}
                        </div>
                        {d.outcomesNote && <p className="text-gray-500">{d.outcomesNote}</p>}
                    </section>

                    {/* ============ 07 · REFLECTION ============ */}
                    <section id="reflection" className="scroll-mt-32">
                        <SectionHeading>{heading("reflection")}</SectionHeading>
                        <div className="grid md:grid-cols-2 gap-10">
                            <div>
                                <h4 className="text-lg font-semibold text-gray-900 mb-3">What I learned</h4>
                                <p className="text-lg text-gray-700 leading-relaxed"><T v={d.learned} ph="What you learned" /></p>
                            </div>
                            <div>
                                <h4 className="text-lg font-semibold text-gray-900 mb-3">What I’d do differently</h4>
                                <p className="text-lg text-gray-700 leading-relaxed"><T v={d.differently} ph="What you'd do differently next time" /></p>
                            </div>
                        </div>
                    </section>

                    {/* OTHER CASE STUDIES */}
                    {d.related.length > 0 && (
                        <section className="pt-10 border-t border-gray-200">
                            <h2 className="text-xl font-medium text-gray-900 mb-6">Other Case Studies</h2>
                            <div className="grid md:grid-cols-2 gap-6">
                                {d.related.map((r, i) => (
                                    <Fragment key={i}>
                                        {r.href ? (
                                            <Link href={r.href} className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition">
                                                <Image src={r.image} alt={`${r.title} thumbnail`} width={800} height={576} className="object-cover w-full" />
                                                <div className="p-4 text-lg font-medium text-gray-800">{r.title}</div>
                                            </Link>
                                        ) : (
                                            <div className="flex aspect-[25/18] items-center justify-center rounded-lg border-2 border-dashed border-amber-300 bg-amber-50 text-amber-900 text-sm">
                                                Add another case study (title, link, thumbnail)
                                            </div>
                                        )}
                                    </Fragment>
                                ))}
                            </div>
                        </section>
                    )}
                </main>
            </div>

            <footer className="py-12 bg-gray-50 border-t border-gray-100">
                <div className="max-w-6xl mx-auto text-center text-gray-500 text-sm">
                    <p>© 2026 Colin O&apos;Neill. All rights reserved.</p>
                </div>
            </footer>
        </div>
    )
}
