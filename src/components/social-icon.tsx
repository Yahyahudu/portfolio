import { Globe } from "lucide-react";
import { SiGithub, SiX } from "@icons-pack/react-simple-icons";

// LinkedIn's "in" mark was removed from the simple-icons library at
// LinkedIn's request, so a small generic glyph is used here instead.
function LinkedInGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="7.5" cy="8" r="1.3" />
      <rect x="6.4" y="10.5" width="2.2" height="7" />
      <path d="M11.5 10.5h2.1v1.1c.5-.8 1.4-1.3 2.5-1.3 1.9 0 3.1 1.3 3.1 3.6v4.6h-2.2v-4.2c0-1.1-.5-1.8-1.5-1.8-.8 0-1.5.6-1.7 1.3-.1.2-.1.5-.1.8v3.9h-2.2v-8Z" />
    </svg>
  );
}

export function SocialIcon({
  icon,
  className,
}: {
  icon: "github" | "linkedin" | "x" | "globe";
  className?: string;
}) {
  switch (icon) {
    case "github":
      return <SiGithub className={className} />;
    case "x":
      return <SiX className={className} />;
    case "linkedin":
      return <LinkedInGlyph className={className} />;
    case "globe":
    default:
      return <Globe className={className} />;
  }
}
