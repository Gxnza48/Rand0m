import type { Variants } from "framer-motion"

// Shared animation variants for all Documentation pages
// ease must be typed as a 4-tuple to satisfy Framer Motion's Easing type
const cubicBezier: [number, number, number, number] = [0.16, 1, 0.3, 1]

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: cubicBezier } },
}

export function sectionVariant(i: number): Variants {
  return {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: i * 0.08, ease: cubicBezier },
    },
  }
}

// Shorthand for inline usage: <motion.div {...sv(2)} />
export const sv = (i: number) => ({
  initial: "hidden" as const,
  whileInView: "visible" as const,
  viewport: { once: true, margin: "-60px" },
  variants: sectionVariant(i),
})

// For explicit animate (no scroll trigger)
export const sa = (i: number) => ({
  initial: "hidden" as const,
  animate: "visible" as const,
  variants: sectionVariant(i),
})
