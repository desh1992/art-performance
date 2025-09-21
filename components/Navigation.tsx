'use client'

import { useState } from 'react'
import { VerticalCutReveal } from "@/components/ui/vertical-cut-reveal";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-sand/30 dark:bg-zinc-900/95 dark:border-zinc-700/30">
      <div className="container-width">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="text-display text-2xl font-bold text-sage dark:text-sage-light">
            <VerticalCutReveal
              splitBy="words"
              staggerDuration={0.08}
              staggerFrom="first"
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 25,
              }}
            >
              Kaiulani Kimbrell
            </VerticalCutReveal>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-body text-charcoal dark:text-white hover:text-sage dark:hover:text-sage-light transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-sage focus:ring-offset-2 rounded"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('coaching')}
              className="text-body text-charcoal dark:text-white hover:text-sage dark:hover:text-sage-light transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-sage focus:ring-offset-2 rounded"
            >
              Coaching
            </button>
            <button
              onClick={() => scrollToSection('calendar')}
              className="text-body text-charcoal dark:text-white hover:text-sage dark:hover:text-sage-light transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-sage focus:ring-offset-2 rounded"
            >
              Calendar
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="btn-primary"
            >
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-charcoal dark:text-white hover:text-sage dark:hover:text-sage-light transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-sage focus:ring-offset-2 rounded"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-sand/30 dark:border-zinc-700/30">
            <div className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection('about')}
                className="text-body text-charcoal dark:text-white hover:text-sage dark:hover:text-sage-light transition-colors duration-200 text-left focus:outline-none focus:ring-2 focus:ring-sage focus:ring-offset-2 rounded"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('coaching')}
                className="text-body text-charcoal dark:text-white hover:text-sage dark:hover:text-sage-light transition-colors duration-200 text-left focus:outline-none focus:ring-2 focus:ring-sage focus:ring-offset-2 rounded"
              >
                Coaching
              </button>
              <button
                onClick={() => scrollToSection('calendar')}
                className="text-body text-charcoal dark:text-white hover:text-sage dark:hover:text-sage-light transition-colors duration-200 text-left focus:outline-none focus:ring-2 focus:ring-sage focus:ring-offset-2 rounded"
              >
                Calendar
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="btn-primary w-fit"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
