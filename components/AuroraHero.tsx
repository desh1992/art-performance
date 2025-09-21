"use client";

import { motion } from "framer-motion";
import React from "react";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { VerticalCutReveal } from "@/components/ui/vertical-cut-reveal";

export default function AuroraHero() {
  return (
    <AuroraBackground>
      <motion.div
        initial={{ opacity: 0.0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="relative flex flex-col gap-4 items-center justify-center px-4 text-center"
      >
        <div className="text-3xl md:text-7xl font-display font-bold text-charcoal dark:text-white">
          <VerticalCutReveal
            splitBy="words"
            staggerDuration={0.15}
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
            Unlock Your Authentic Performance
          </VerticalCutReveal>
        </div>
        <div className="font-body text-base md:text-2xl text-charcoal/80 dark:text-neutral-200 py-4 max-w-4xl">
          Vocal Performance, Acting, and Public Speaking Coaching with professional actress, songwriter, and performer Kaiulani Kimbrell
        </div>
        <div className="font-body text-sm md:text-lg text-charcoal/70 dark:text-neutral-300 max-w-3xl mb-6">
          There is a secret to performing and to becoming an effective speaker that many teachers, and most students, overlook. I would love to support you in unlocking this secret and in becoming the most successful performer, speaker, and artist you can be.
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-sage hover:bg-sage-dark text-white rounded-full w-fit px-6 py-3 text-lg font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-sage focus:ring-offset-2"
          >
            Start Your Journey
          </button>
          <button 
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="border-2 border-sage text-sage hover:bg-sage hover:text-white rounded-full w-fit px-6 py-3 text-lg font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-sage focus:ring-offset-2"
          >
            Learn More
          </button>
        </div>
      </motion.div>
    </AuroraBackground>
  );
}
