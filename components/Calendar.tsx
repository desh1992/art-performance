'use client'

import { VerticalCutReveal } from "@/components/ui/vertical-cut-reveal";

export default function Calendar() {
  return (
    <section id="calendar" className="section-padding bg-cream">
      <div className="container-width">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-6">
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
                Availability & Booking
              </VerticalCutReveal>
            </h2>
            <p className="text-body text-xl text-charcoal/80">
              Check my availability and book your coaching session
            </p>
          </div>

          {/* Calendar Placeholder */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <div className="space-y-6">
              <h3 className="text-display text-2xl font-semibold text-charcoal text-center">
                Weekly Schedule
              </h3>
              
              {/* Schedule Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Regular Hours */}
                <div className="space-y-4">
                  <h4 className="text-display text-lg font-semibold text-sage">
                    Regular Hours
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 bg-sand/30 rounded-lg">
                      <span className="text-body font-medium text-charcoal">Monday–Friday</span>
                      <span className="text-body text-charcoal/70">5–8 p.m.</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-sand/30 rounded-lg">
                      <span className="text-body font-medium text-charcoal">Monday & Thursday</span>
                      <span className="text-body text-charcoal/70">12–3 p.m.</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-sand/30 rounded-lg">
                      <span className="text-body font-medium text-charcoal">Saturday</span>
                      <span className="text-body text-charcoal/70">11 a.m.–1 p.m.</span>
                    </div>
                  </div>
                </div>

                {/* Booking Info */}
                <div className="space-y-4">
                  <h4 className="text-display text-lg font-semibold text-sage">
                    Booking Information
                  </h4>
                  <div className="space-y-3">
                    <div className="p-4 bg-sage/10 rounded-lg">
                      <p className="text-body text-charcoal/80">
                        <strong>Advance Booking:</strong> Available up to one month in advance
                      </p>
                    </div>
                    <div className="p-4 bg-sage/10 rounded-lg">
                      <p className="text-body text-charcoal/80">
                        <strong>Rolling Schedule:</strong> Each passing week opens additional dates for the following month
                      </p>
                    </div>
                    <div className="p-4 bg-brown/10 rounded-lg">
                      <p className="text-body text-charcoal/80">
                        <strong>Last-Minute:</strong> Email for urgent audition preparation
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Calendar Placeholder */}
              <div className="mt-8">
                <div className="bg-sand/20 rounded-2xl p-8 text-center space-y-4">
                  <div className="w-16 h-16 bg-sage/20 rounded-full mx-auto flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-sage"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <h4 className="text-display text-lg font-semibold text-charcoal">
                    Interactive Calendar
                  </h4>
                  <p className="text-body text-charcoal/70">
                    Calendar booking system coming soon. For now, please contact me directly to schedule your session.
                  </p>
                </div>
              </div>

              {/* Contact CTA */}
              <div className="text-center space-y-4">
                <p className="text-body text-charcoal/80">
                  Ready to book your session or have questions about availability?
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="btn-primary"
                  >
                    Contact Me
                  </button>
                  <a
                    href="mailto:kaiulanimusic@gmail.com"
                    className="btn-outline"
                  >
                    Email Directly
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
