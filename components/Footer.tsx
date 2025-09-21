'use client'

export default function Footer() {
  return (
    <footer className="bg-sage-darker text-white">
      <div className="container-width">
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand */}
            <div className="space-y-4">
              <h3 className="text-display text-2xl font-bold text-white">
                Kaiulani Kimbrell
              </h3>
              <p className="text-body text-white/80">
                Professional actress, songwriter, and performance coach helping you unlock your authentic voice.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-display text-lg font-semibold text-white">
                Quick Links
              </h4>
              <div className="space-y-2">
                <button
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="block text-body text-white/80 hover:text-white transition-colors duration-200 text-left"
                >
                  About
                </button>
                <button
                  onClick={() => document.getElementById('coaching')?.scrollIntoView({ behavior: 'smooth' })}
                  className="block text-body text-white/80 hover:text-white transition-colors duration-200 text-left"
                >
                  Coaching Services
                </button>
                <button
                  onClick={() => document.getElementById('calendar')?.scrollIntoView({ behavior: 'smooth' })}
                  className="block text-body text-white/80 hover:text-white transition-colors duration-200 text-left"
                >
                  Availability
                </button>
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="block text-body text-white/80 hover:text-white transition-colors duration-200 text-left"
                >
                  Contact
                </button>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h4 className="text-display text-lg font-semibold text-white">
                Contact
              </h4>
              <div className="space-y-2">
                <a
                  href="mailto:kaiulanimusic@gmail.com"
                  className="block text-body text-white/80 hover:text-white transition-colors duration-200"
                >
                  kaiulanimusic@gmail.com
                </a>
                <p className="text-body text-white/80">
                  Montgomery County, Maryland
                </p>
                <p className="text-body text-white/80">
                  Virtual sessions available
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-8 pt-8 border-t border-white/20">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-body text-white/60">
                © 2024 Kaiulani Kimbrell. All rights reserved.
              </p>
              <div className="flex items-center space-x-4">
                <a
                  href="https://www.imdb.com/name/nm1130116/bio/?ref_=nm_ov_bio_sm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-body text-white/60 hover:text-white transition-colors duration-200"
                >
                  IMDB
                </a>
                <span className="text-white/40">•</span>
                <a
                  href="mailto:kaiulanimusic@gmail.com"
                  className="text-body text-white/60 hover:text-white transition-colors duration-200"
                >
                  Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
