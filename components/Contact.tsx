'use client'

import { useState } from 'react'
import { VerticalCutReveal } from "@/components/ui/vertical-cut-reveal";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Create mailto link with form data
    const subject = `Coaching Inquiry from ${formData.name}`
    const body = `Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service Interest: ${formData.service}

Message:
${formData.message}`
    
    const mailtoLink = `mailto:kaiulanimusic@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailtoLink
  }

  return (
    <section id="contact" className="section-padding bg-sand">
      <div className="container-width">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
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
                    Get In Touch
                  </VerticalCutReveal>
                </h2>
                <p className="text-body text-xl text-charcoal/80">
                  Ready to unlock your authentic performance? Let's start your journey together.
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-6">
                <div className="bg-white/60 rounded-2xl p-6 space-y-4">
                  <h3 className="text-display text-xl font-semibold text-charcoal">
                    Contact Information
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 text-sage mt-1">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-body font-medium text-charcoal">Email</p>
                        <a 
                          href="mailto:kaiulanimusic@gmail.com"
                          className="text-body text-sage hover:text-sage-dark transition-colors duration-200"
                        >
                          kaiulanimusic@gmail.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 text-sage mt-1">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-body font-medium text-charcoal">Location</p>
                        <p className="text-body text-charcoal/70">Montgomery County, Maryland</p>
                        <p className="text-body text-charcoal/70">Virtual sessions available worldwide</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 text-sage mt-1">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-body font-medium text-charcoal">IMDB Profile</p>
                        <a 
                          href="https://www.imdb.com/name/nm1130116/bio/?ref_=nm_ov_bio_sm"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-body text-sage hover:text-sage-dark transition-colors duration-200"
                        >
                          View Professional Credits
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Response */}
                <div className="bg-brown/10 rounded-2xl p-6">
                  <h4 className="text-display text-lg font-semibold text-charcoal mb-3">
                    Quick Response
                  </h4>
                  <p className="text-body text-charcoal/80">
                    For last-minute audition preparation or urgent inquiries, email me directly at kaiulanimusic@gmail.com for the fastest response.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white/60 rounded-2xl p-8">
              <h3 className="text-display text-2xl font-semibold text-charcoal mb-6">
                Send a Message
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-charcoal/80 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-b-2 border-charcoal/30 bg-transparent text-body text-charcoal placeholder-charcoal/50 focus:border-sage focus:outline-none transition-colors duration-200"
                      placeholder="Your full name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-charcoal/80 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-b-2 border-charcoal/30 bg-transparent text-body text-charcoal placeholder-charcoal/50 focus:border-sage focus:outline-none transition-colors duration-200"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-charcoal/80 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-b-2 border-charcoal/30 bg-transparent text-body text-charcoal placeholder-charcoal/50 focus:border-sage focus:outline-none transition-colors duration-200"
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-charcoal/80 mb-2">
                    Service Interest
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-b-2 border-charcoal/30 bg-transparent text-body text-charcoal focus:border-sage focus:outline-none transition-colors duration-200"
                  >
                    <option value="">Select a service</option>
                    <option value="vocal-performance">Vocal Performance</option>
                    <option value="acting">Acting</option>
                    <option value="public-speaking">Public Speaking</option>
                    <option value="audition-prep">Audition Preparation</option>
                    <option value="group-coaching">Group Coaching</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-charcoal/80 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border-b-2 border-charcoal/30 bg-transparent text-body text-charcoal placeholder-charcoal/50 focus:border-sage focus:outline-none transition-colors duration-200 resize-none"
                    placeholder="Tell me about your goals and how I can help you..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
