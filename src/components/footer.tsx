import { SocialIcon } from "@/components/social-icon";
import { profile, socialLinks } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-10 dark:bg-[#060b18] bg-gray-200/60 border-t dark:border-white/5 border-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <a
            href="#hero"
            className="text-lg font-bold tracking-tight flex items-center gap-2"
          >
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white text-sm font-bold">
              {profile.initial}
            </span>
            <span className="dark:text-white text-gray-900">
              {profile.firstName}
              <span className="text-indigo-500">.</span>
            </span>
          </a>

          <div className="flex items-center gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                title={link.label}
                aria-label={link.label.replace(" (placeholder)", "")}
                className="p-2.5 rounded-full glass-card text-gray-400 hover:text-indigo-500 transition-colors"
              >
                <SocialIcon icon={link.icon} className="w-4 h-4" />
              </a>
            ))}
          </div>

          <p className="text-xs text-gray-400 dark:text-gray-500">
            &copy; {year} {profile.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
