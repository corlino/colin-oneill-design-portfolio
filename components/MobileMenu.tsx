"use client"

import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion"

interface MobileMenuProps {
    isOpen: boolean
    setIsOpen: (open: boolean) => void
}

const links = [
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
    { label: "Resume", href: "/resume.pdf", newTab: true },
]

// Blue to purple, matching the desktop Resume link
const resumeColors =
    "text-[#47C7F0] active:text-[#722BFF] focus-visible:text-[#722BFF] data-[selected]:text-[#722BFF] [@media(hover:hover)]:hover:text-[#722BFF]"

const easeOut = [0.22, 1, 0.36, 1] as const
const easeIn = [0.4, 0, 1, 1] as const

const overlay: Variants = {
    closed: { opacity: 0, transition: { duration: 0.2 } },
    open: {
        opacity: 1,
        transition: { duration: 0.2, delayChildren: 0.05, staggerChildren: 0.07 },
    },
}

// Items enter one after another from the right and leave together
const slideItem: Variants = {
    closed: { x: "100%", opacity: 0, transition: { duration: 0.2, ease: easeIn } },
    open: { x: 0, opacity: 1, transition: { duration: 0.4, ease: easeOut } },
}

const fadeItem: Variants = {
    closed: { opacity: 0 },
    open: { opacity: 1 },
}

export default function MobileMenu({ isOpen, setIsOpen }: MobileMenuProps) {
    const [mounted, setMounted] = useState(false)
    const reduceMotion = useReducedMotion()
    const buttonRef = useRef<HTMLButtonElement>(null)
    const menuRef = useRef<HTMLElement>(null)
    const pendingHash = useRef<string | null>(null)

    useEffect(() => setMounted(true), [])

    useEffect(() => {
        if (!isOpen) return

        pendingHash.current = null
        const root = document.documentElement
        const previousOverflow = root.style.overflow
        root.style.overflow = "hidden"

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsOpen(false)
                buttonRef.current?.focus({ preventScroll: true })
                return
            }
            if (event.key !== "Tab") return

            // Keep Tab moving between the toggle and the menu links
            const stops = [buttonRef.current, ...(menuRef.current?.querySelectorAll("a") ?? [])]
            const current = stops.indexOf(document.activeElement as HTMLAnchorElement)
            const next = current === -1 ? 0 : (current + (event.shiftKey ? -1 : 1) + stops.length) % stops.length
            event.preventDefault()
            stops[next]?.focus({ preventScroll: true })
        }

        // The menu is phone only, so close it if the screen becomes wider
        const desktop = window.matchMedia("(min-width: 768px)")
        const onResize = () => desktop.matches && setIsOpen(false)

        document.addEventListener("keydown", onKeyDown)
        desktop.addEventListener("change", onResize)
        return () => {
            root.style.overflow = previousOverflow
            document.removeEventListener("keydown", onKeyDown)
            desktop.removeEventListener("change", onResize)
        }
    }, [isOpen, setIsOpen])

    const scrollToPending = () => {
        const hash = pendingHash.current
        pendingHash.current = null
        if (!hash) return
        window.history.pushState(null, "", hash)
        document.querySelector(hash)?.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth" })
    }

    const line = "absolute left-0 top-1/2 -mt-px h-0.5 w-6 rounded-full bg-gray-900"
    const lineTransition = { duration: reduceMotion ? 0 : 0.25, ease: easeOut }

    return (
        <>
            <button
                ref={buttonRef}
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="-mr-2.5 p-2.5"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                aria-controls="mobile-menu"
            >
                <span className="relative block h-6 w-6" aria-hidden="true">
                    <motion.span className={line} initial={false} animate={isOpen ? { y: 0, rotate: 45 } : { y: -7, rotate: 0 }} transition={lineTransition} />
                    <motion.span className={line} initial={false} animate={{ opacity: isOpen ? 0 : 1 }} transition={lineTransition} />
                    <motion.span className={line} initial={false} animate={isOpen ? { y: 0, rotate: -45 } : { y: 7, rotate: 0 }} transition={lineTransition} />
                </span>
            </button>

            {/* Rendered on the body because the header's blur would trap a fixed
                element inside it. z-30 keeps it just below the header (z-40). */}
            {mounted &&
                createPortal(
                    <AnimatePresence onExitComplete={scrollToPending}>
                        {isOpen && (
                            <motion.nav
                                ref={menuRef}
                                id="mobile-menu"
                                aria-label="Mobile"
                                className="fixed inset-0 z-30 overflow-y-auto overflow-x-hidden bg-white/90 px-8 pb-10 pt-32 backdrop-blur-md md:hidden"
                                variants={overlay}
                                initial="closed"
                                animate="open"
                                exit="closed"
                            >
                                <ul className="space-y-4">
                                    {links.map(({ label, href, newTab }) => (
                                        <motion.li key={href} variants={reduceMotion ? fadeItem : slideItem}>
                                            <a
                                                href={href}
                                                {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                                onClick={(event) => {
                                                    // Keep the tapped link highlighted while the menu closes
                                                    event.currentTarget.dataset.selected = "true"
                                                    if (!newTab) {
                                                        event.preventDefault()
                                                        pendingHash.current = href
                                                    }
                                                    setIsOpen(false)
                                                }}
                                                className={`nav-link block [--nav-link-line:3px] [--nav-link-nudge:-0.5rem] py-2 text-right text-4xl font-medium outline-none transition-colors duration-200 ${newTab ? resumeColors : "text-gray-900"}`}
                                            >
                                                <span className="nav-link-label">{label}</span>
                                            </a>
                                        </motion.li>
                                    ))}
                                </ul>
                            </motion.nav>
                        )}
                    </AnimatePresence>,
                    document.body,
                )}
        </>
    )
}
