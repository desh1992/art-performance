'use client'

import { VerticalCutReveal } from "@/components/ui/vertical-cut-reveal";

export default function About() {
  return (
    <section id="about" className="section-padding bg-sand">
      <div className="container-width">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image Placeholder */}
          <div className="relative order-2 md:order-1">
            <div className="aspect-[4/5] bg-cream/50 rounded-2xl flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-brown/20 rounded-full mx-auto flex items-center justify-center">
                  <svg
                    className="w-10 h-10 text-brown"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <p className="text-body text-brown font-medium">
                  Bio Photo
                </p>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-8 order-1 md:order-2">
            <div className="space-y-6">
              <h2 className="text-display text-3xl md:text-4xl font-bold text-charcoal">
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
                  intersectionThreshold={0.2}
                  intersectionRootMargin="0px"
                >
                  Bio and Description
                </VerticalCutReveal>
              </h2>
              
              <div className="space-y-6 text-body text-charcoal/80">
                <p>
                  I am a professional actress and singer-songwriter based in Los Angeles, currently spending the next year in Montgomery County, Maryland.
                </p>
                
                <p>
                  I have been performing in local and regional theatre since the age of four and have trained at esteemed institutions such as NYU, as well as with acclaimed singing, acting, dance, and performance teachers and artists from New York to Los Angeles to Mumbai over the span of my multi-decade career. I have worked at Warner Bros. and New Line Cinema and received a record development deal with A&M Geffen early in my career.
                </p>
                
                <p>
                  I have written hundreds of songs, performed on dozens of stages, and been fortunate to gain behind-the-scenes experience in the film and television industry in Los Angeles.
                </p>
                
                <p>
                  For the past 20 years, I have coached hundreds of aspiring actors, musicians, and storytellers, both privately and in group classes, including at Hollywood Pop Academy.
                </p>
                
                <p>
                  While in Maryland, I am excited to support local aspiring and established artists, as well as those seeking help with public speaking. (Of course, distance coaching over Zoom remains available for long-distance students.)
                </p>
              </div>
            </div>

            {/* Credentials */}
            <div className="bg-white/60 rounded-2xl p-6 space-y-4">
              <h3 className="text-display text-xl font-semibold text-charcoal">
                Professional Experience
              </h3>
              <ul className="space-y-2 text-body text-charcoal/70">
                <li className="flex items-start space-x-2">
                  <span className="text-sage mt-1">→</span>
                  <span>20+ years coaching experience</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-sage mt-1">→</span>
                  <span>Warner Bros. and New Line Cinema</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-sage mt-1">→</span>
                  <span>A&M Geffen record development deal</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-sage mt-1">→</span>
                  <span>Hollywood Pop Academy instructor</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-sage mt-1">→</span>
                  <span>NYU training and international experience</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
