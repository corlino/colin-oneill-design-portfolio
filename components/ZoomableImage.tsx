"use client"

import { useState, type ReactNode } from "react"
import Image, { type ImageProps } from "next/image"
import * as Dialog from "@radix-ui/react-dialog"
import { X, ZoomIn, ZoomOut } from "lucide-react"

/**
 * A next/image that opens full screen when clicked.
 * - First view: the whole image fits the screen.
 * - Click the image (or the zoom button) to view it at full size and scroll/pan.
 * - Esc, the ✕ button, or clicking the dark background closes it.
 *
 * Use it exactly like <Image>: <ZoomableImage src=... alt=... width=... height=... />
 * Pass `trigger` to open the image from a text link instead of a thumbnail:
 *   <ZoomableImage src=... alt=... width=... height=... trigger="information architecture" />
 * Very tall images (more than twice as tall as wide) open fitted to the screen width, so they can be scrolled.
 * Pass `whiteBackground` for a transparent image that needs white behind it in the viewer (e.g. a diagram).
 */
export function ZoomableImage({ className, sizes, priority, trigger, triggerClassName, whiteBackground, ...props }: ImageProps & { trigger?: ReactNode; triggerClassName?: string; whiteBackground?: boolean }) {
    const [open, setOpen] = useState(false)
    const [zoomed, setZoomed] = useState(false)

    const fullWidth = Math.min(Number(props.width) || 3840, 3840)
    const tall = Number(props.height) > Number(props.width) * 2
    const bg = whiteBackground ? " bg-white" : ""

    const onOpenChange = (next: boolean) => {
        setOpen(next)
        if (!next) setZoomed(false)
    }

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Trigger asChild>
                {trigger ? (
                    <button
                        type="button"
                        className={triggerClassName ?? "inline cursor-zoom-in underline underline-offset-4 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#47C7F0] rounded"}
                    >
                        {trigger}
                    </button>
                ) : (
                <button
                    type="button"
                    aria-label={`Enlarge image: ${props.alt}`}
                    className="group relative block w-full cursor-zoom-in rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#47C7F0] focus-visible:ring-offset-2"
                >
                    <Image {...props} sizes={sizes} priority={priority} className={className} />
                    <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-white/90 p-2 text-gray-700 shadow-md opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                        <ZoomIn className="h-4 w-4" />
                    </span>
                </button>
                )}
            </Dialog.Trigger>

            <Dialog.Portal>
                {/* z-[60] sits above the site's texture overlay (z-50) and nav (z-40) */}
                <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/90 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
                <Dialog.Content
                    aria-describedby={undefined}
                    className="fixed inset-0 z-[60] flex flex-col focus:outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0"
                >
                    <Dialog.Title className="sr-only">{props.alt}</Dialog.Title>

                    {/* Toolbar */}
                    <div className="flex shrink-0 items-center justify-end gap-2 p-4">
                        <button
                            type="button"
                            onClick={() => setZoomed((z) => !z)}
                            className="rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20"
                            aria-label={zoomed ? "Fit image to screen" : "View image at full size"}
                        >
                            {zoomed ? <ZoomOut className="h-5 w-5" /> : <ZoomIn className="h-5 w-5" />}
                        </button>
                        <Dialog.Close
                            className="rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20"
                            aria-label="Close"
                        >
                            <X className="h-5 w-5" />
                        </Dialog.Close>
                    </div>

                    {/* Image area: clicking the dark background closes */}
                    <div
                        className={`min-h-0 flex-1 overflow-auto ${zoomed ? "" : tall ? "px-4 pb-8 md:px-10" : "flex items-center justify-center px-4 pb-8 md:px-10"}`}
                        onClick={(e) => {
                            if (e.target === e.currentTarget) onOpenChange(false)
                        }}
                    >
                        <Image
                            {...props}
                            sizes={zoomed ? `${fullWidth}px` : "100vw"}
                            quality={90}
                            onClick={() => setZoomed((z) => !z)}
                            style={zoomed ? { width: fullWidth, maxWidth: "none", height: "auto" } : undefined}
                            className={
                                zoomed
                                    ? `mx-auto cursor-zoom-out${bg}`
                                    : tall
                                    ? `mx-auto h-auto w-full max-w-5xl cursor-zoom-in rounded-lg${bg}`
                                    : `h-auto max-h-[calc(100vh-7rem)] w-auto max-w-full cursor-zoom-in object-contain${bg}`
                            }
                        />
                    </div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}
