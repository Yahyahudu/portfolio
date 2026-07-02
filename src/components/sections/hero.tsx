"use client";

import { motion } from "motion/react";
import { FolderOpen, Mail, ChevronDown } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { TypedText } from "@/components/typed-text";
import { HeroParticles } from "@/components/hero-particles";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      <HeroParticles />

      <div className="absolute inset-0 grid-bg opacity-50 dark:opacity-30 z-[1] pointer-events-none" />

      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-indigo-500/20 rounded-full blur-[120px] animate-float pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue-500/15 rounded-full blur-[120px] animate-float-delay pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-500/8 rounded-full blur-[150px] animate-float-slow pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <Reveal
          direction="down"
          duration={0.6}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium mb-8"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          Available for Projects &amp; Opportunities
        </Reveal>

        <Reveal delay={100} duration={0.7} as="div">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4 dark:text-white text-gray-900"
          >
            Yahaya Hudu <span className="gradient-text">Garba</span>
          </motion.h1>
        </Reveal>

        <Reveal
          delay={200}
          duration={0.7}
          className="text-lg sm:text-xl md:text-2xl font-medium text-gray-500 dark:text-gray-400 mb-6 h-10 sm:h-12"
        >
          <TypedText strings={profile.rotatingTitles} />
        </Reveal>

        <Reveal
          delay={300}
          duration={0.7}
          className="max-w-2xl mx-auto text-base sm:text-lg text-gray-500 dark:text-gray-400 mb-10 leading-relaxed"
        >
          <p>{profile.tagline}</p>
        </Reveal>

        <Reveal
          delay={400}
          duration={0.7}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold text-sm shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105 transition-all duration-300 inline-flex items-center gap-2"
          >
            <FolderOpen className="w-4 h-4" /> View Projects
          </a>
          <a
            href="#contact"
            className="px-7 py-3.5 rounded-xl glass-card dark:text-white text-gray-800 font-semibold text-sm hover:scale-105 transition-all duration-300 inline-flex items-center gap-2"
          >
            <Mail className="w-4 h-4" /> Get In Touch
          </a>
        </Reveal>

        <Reveal delay={600} duration={0.7} className="mt-16">
          <motion.a
            href="#about"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full glass-card text-gray-400 hover:text-indigo-500 transition-colors"
          >
            <ChevronDown className="w-5 h-5" />
          </motion.a>
        </Reveal>
      </div>
    </section>
  );
}
