'use client'

import { VerticalCutReveal } from "@/components/ui/vertical-cut-reveal";

export default function Coaching() {
  return (
    <section id="coaching" className="section-padding bg-sage-darker">
      <div className="container-width">
        <div className="text-center space-y-12">
          {/* Header */}
          <div className="space-y-6">
            <h2 className="text-display text-3xl md:text-4xl font-bold text-white">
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
                Coaching Services
              </VerticalCutReveal>
            </h2>
            <p className="text-body text-xl text-white/90 max-w-3xl mx-auto">
              We can work virtually via Zoom or in person, depending on your needs and location. Private coaching sessions range from 30 minutes to 1 hour, with 1 hour being typical.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Vocal Performance */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 space-y-6">
              <div className="w-16 h-16 bg-white/20 rounded-full mx-auto flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
                  />
                </svg>
              </div>
              <div className="space-y-4">
                <h3 className="text-display text-xl font-semibold text-white">
                  Vocal Performance
                </h3>
                <p className="text-body text-white/80">
                  Develop your authentic voice and stage presence. Learn to connect with your audience through powerful vocal techniques and emotional expression.
                </p>
              </div>
            </div>

            {/* Acting */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 space-y-6">
              <div className="w-16 h-16 bg-white/20 rounded-full mx-auto flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div className="space-y-4">
                <h3 className="text-display text-xl font-semibold text-white">
                  Acting
                </h3>
                <p className="text-body text-white/80">
                  Master the craft of acting with techniques that bring authenticity to every performance. Build confidence and develop your unique artistic voice.
                </p>
              </div>
            </div>

            {/* Public Speaking */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 space-y-6">
              <div className="w-16 h-16 bg-white/20 rounded-full mx-auto flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 0h10m-10 0a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V6a2 2 0 00-2-2M9 10h6m-6 4h6"
                  />
                </svg>
              </div>
              <div className="space-y-4">
                <h3 className="text-display text-xl font-semibold text-white">
                  Public Speaking
                </h3>
                <p className="text-body text-white/80">
                  Overcome stage fright and deliver compelling presentations. Learn to engage audiences and communicate with confidence and clarity.
                </p>
              </div>
            </div>
          </div>

          {/* Session Details */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-4xl mx-auto">
            <div className="space-y-6">
              <h3 className="text-display text-2xl font-semibold text-white text-center">
                Session Options
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="text-display text-lg font-semibold text-white">
                    Private Sessions
                  </h4>
                  <ul className="space-y-2 text-body text-white/80">
                    <li className="flex items-start space-x-2">
                      <span className="text-white mt-1">→</span>
                      <span>30 minutes - Quick audition prep</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-white mt-1">→</span>
                      <span>1 hour - Comprehensive coaching (typical)</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-white mt-1">→</span>
                      <span>In-person or virtual via Zoom</span>
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-display text-lg font-semibold text-white">
                    Group Sessions
                  </h4>
                  <ul className="space-y-2 text-body text-white/80">
                    <li className="flex items-start space-x-2">
                      <span className="text-white mt-1">→</span>
                      <span>Available when appropriate</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-white mt-1">→</span>
                      <span>Collaborative learning environment</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-white mt-1">→</span>
                      <span>Peer feedback and support</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-secondary"
            >
              Book Your Session
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
