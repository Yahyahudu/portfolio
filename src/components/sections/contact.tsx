"use client";

import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { profile } from "@/data/profile";

export function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      "This is a preview — the form does not submit. Please reach out via email or phone."
    );
  };

  return (
    <section id="contact" className="py-20 sm:py-28 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal duration={0.6} className="text-center mb-14">
          <span className="text-xs font-semibold tracking-widest uppercase text-indigo-500 mb-3 block">
            Contact
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold dark:text-white text-gray-900 tracking-tight">
            Let&apos;s Work Together
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Have a project in mind? Reach out and let&apos;s discuss how I can
            help bring your ideas to life.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-5 gap-8">
          <Reveal
            direction="right"
            duration={0.6}
            className="lg:col-span-2 space-y-4"
          >
            <div className="glass-card rounded-2xl p-5 flex items-center gap-4 card-lift">
              <div className="w-11 h-11 rounded-xl bg-indigo-500/15 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-indigo-500" />
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Email
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="font-medium dark:text-white text-gray-800 text-sm hover:text-indigo-500 transition-colors"
                >
                  {profile.email}
                </a>
              </div>
            </div>
            <div className="glass-card rounded-2xl p-5 flex items-center gap-4 card-lift">
              <div className="w-11 h-11 rounded-xl bg-blue-500/15 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Phone
                </p>
                <a
                  href={`tel:${profile.phoneHref}`}
                  className="font-medium dark:text-white text-gray-800 text-sm hover:text-indigo-500 transition-colors"
                >
                  {profile.phone}
                </a>
              </div>
            </div>
            <div className="glass-card rounded-2xl p-5 flex items-center gap-4 card-lift">
              <div className="w-11 h-11 rounded-xl bg-teal-500/15 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-teal-500" />
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Location
                </p>
                <p className="font-medium dark:text-white text-gray-800 text-sm">
                  {profile.location}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal
            direction="left"
            duration={0.6}
            className="lg:col-span-3 glass-card rounded-2xl p-6 sm:p-8"
          >
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl glass-card dark:text-white text-gray-800 placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl glass-card dark:text-white text-gray-800 placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Project inquiry"
                  className="w-full px-4 py-3 rounded-xl glass-card dark:text-white text-gray-800 placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 rounded-xl glass-card dark:text-white text-gray-800 placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-sm resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold text-sm shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-[1.02] transition-all duration-300 inline-flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" /> Send Message
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
