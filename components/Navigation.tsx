"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";

const navLinks = [
  { href: "/", label: "Discover" },
  { href: "/collection", label: "My Collection" },
  { href: "/collector/collector-alpha", label: "My Profile" },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-canvas/90 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-sm bg-gold flex items-center justify-center">
            <span className="text-canvas font-bold text-xs">A</span>
          </div>
          <span className="font-display text-lg text-heading tracking-tight">
            Arc<span className="text-gold">Lens</span>
          </span>
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                "px-4 py-2 rounded-md text-sm font-medium transition-colors",
                pathname === link.href
                  ? "bg-elevated text-heading"
                  : "text-muted hover:text-body hover:bg-elevated/50"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Auth CTA */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted px-2 py-1 rounded border border-border bg-elevated">
            POC Demo
          </span>
          <button className="px-4 py-2 rounded-md text-sm font-semibold bg-gold text-canvas hover:bg-gold-bright transition-colors">
            Sign In
          </button>
        </div>
      </div>
    </nav>
  );
}
