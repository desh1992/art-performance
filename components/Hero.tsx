'use client'

export default function Hero() {
  return (
    <section className="section-padding pt-24 bg-cream">
      <div className="container-width">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-display text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal leading-tight">
                Unlock Your Authentic Performance
              </h1>
              <p className="text-body text-xl md:text-2xl text-charcoal/80 leading-relaxed">
                Vocal Performance, Acting, and Public Speaking Coaching with professional actress, songwriter, and performer Kaiulani Kimbrell
              </p>
            </div>
            
            <div className="space-y-4">
              <p className="text-body text-lg text-charcoal/70">
                There is a secret to performing and to becoming an effective speaker that many teachers, and most students, overlook. I would love to support you in unlocking this secret and in becoming the most successful performer, speaker, and artist you can be.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="btn-primary"
                >
                  Start Your Journey
                </button>
                <button
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="btn-outline"
                >
                  Learn More
                </button>
              </div>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="relative">
            <div className="aspect-[4/5] bg-sand/30 rounded-2xl flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-24 h-24 bg-sage/20 rounded-full mx-auto flex items-center justify-center">
                  <svg
                    className="w-12 h-12 text-sage"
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
                <p className="text-body text-sage font-medium">
                  Professional Photo
                </p>
                <p className="text-sm text-charcoal/60">
                  Coming Soon
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
