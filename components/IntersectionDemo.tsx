'use client'

import { VerticalCutReveal } from "@/components/ui/vertical-cut-reveal"

export default function IntersectionDemo() {
  return (
    <div className="min-h-screen bg-cream space-y-32 py-16">
      {/* Demo Section 1 */}
      <section className="container-width">
        <div className="text-center space-y-8">
          <h2 className="text-display text-4xl font-bold text-charcoal">
            <VerticalCutReveal
              splitBy="words"
              staggerDuration={0.1}
              staggerFrom="first"
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 25,
              }}
              useIntersectionObserver={true}
              intersectionThreshold={0.3}
              intersectionRootMargin="0px"
            >
              Scroll Down to See Magic
            </VerticalCutReveal>
          </h2>
          <p className="text-body text-lg text-charcoal/70 max-w-2xl mx-auto">
            This title animates when it comes into view. Keep scrolling to see more examples!
          </p>
        </div>
      </section>

      {/* Demo Section 2 */}
      <section className="container-width">
        <div className="text-center space-y-8">
          <h2 className="text-display text-4xl font-bold text-sage">
            <VerticalCutReveal
              splitBy="characters"
              staggerDuration={0.05}
              staggerFrom="center"
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 25,
              }}
              useIntersectionObserver={true}
              intersectionThreshold={0.2}
              intersectionRootMargin="0px"
            >
              Character Animation
            </VerticalCutReveal>
          </h2>
          <p className="text-body text-lg text-charcoal/70 max-w-2xl mx-auto">
            This title animates character by character from the center outward.
          </p>
        </div>
      </section>

      {/* Demo Section 3 */}
      <section className="container-width">
        <div className="text-center space-y-8">
          <h2 className="text-display text-4xl font-bold text-brown">
            <VerticalCutReveal
              splitBy="words"
              staggerDuration={0.15}
              staggerFrom="last"
              reverse={true}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 25,
              }}
              useIntersectionObserver={true}
              intersectionThreshold={0.2}
              intersectionRootMargin="0px"
            >
              Reverse Animation
            </VerticalCutReveal>
          </h2>
          <p className="text-body text-lg text-charcoal/70 max-w-2xl mx-auto">
            This title animates from the last word to the first, with reverse direction.
          </p>
        </div>
      </section>

      {/* Demo Section 4 */}
      <section className="container-width">
        <div className="text-center space-y-8">
          <h2 className="text-display text-4xl font-bold text-charcoal">
            <VerticalCutReveal
              splitBy="words"
              staggerDuration={0.08}
              staggerFrom="random"
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 25,
              }}
              useIntersectionObserver={true}
              intersectionThreshold={0.2}
              intersectionRootMargin="0px"
            >
              Random Stagger Effect
            </VerticalCutReveal>
          </h2>
          <p className="text-body text-lg text-charcoal/70 max-w-2xl mx-auto">
            This title animates with a random stagger pattern for a unique effect.
          </p>
        </div>
      </section>
    </div>
  )
}
