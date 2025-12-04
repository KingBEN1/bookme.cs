"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/solutions", label: "Solutions" },
  { href: "/pricing", label: "Pricing" },
  { href: "/support", label: "Support" },
  { href: "/contact", label: "Contact" },
  { href: "/my-bookings", label: "My Bookings" }
];

const style = `
/* Shake */
@keyframes subtleShake {
  0%,100% { transform: translateX(0); }
  25% { transform: translateX(-2px); }
  75% { transform: translateX(2px); }
}

/* Neon glow */
.neon-hover:hover {
  text-shadow: 0 0 8px #7f5af0, 0 0 14px #7f5af0;
}

/* Magnetic hover for mobile + desktop */
.magnet {
  transition: transform .15s ease;
}
.magnet:hover {
  transform: translateY(-2px) scale(1.04);
}

/* Mobile menu animation */
@keyframes slideFade {
  0% { opacity: 0; transform: translateY(-10px); }
  100% { opacity: 1; transform: translateY(0); }
}
.animate-menu {
  animation: slideFade .25s ease-out;
}
`;

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <style>{style}</style>

      <div className="sticky top-0 z-40 bg-slate-950/80 border-b border-white/10 backdrop-blur-xl">
        <div className="container-std flex items-center justify-between py-4">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 text-[15px] font-semibold cursor-pointer"
          >
            <div className="h-8 w-8 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-500 shadow-soft-3d" />
            <span>Book<span className="text-indigo-300">Me</span></span>
          </Link>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-slate-200"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>

          {/* Desktop Links */}
          <nav className="hidden md:flex gap-8 text-sm">
            {links.map((l) => {
              const active =
                l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);

              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`
                    relative group cursor-pointer font-medium neon-hover magnet
                    ${active ? "text-indigo-300" : "text-slate-300 hover:text-indigo-200"}
                  `}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-2">
            <Link
              href="/barber-ardi"
              className="btn-ghost text-xs px-3 py-1.5 magnet neon-hover transition shadow-indigo-400/50"
            >
              Bëj një termin
            </Link>
            <Link
              href="/dashboard"
              className="btn-primary text-xs px-3 py-1.5 magnet neon-hover transition shadow-indigo-400/50"
            >
              Paneli
            </Link>
          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden flex flex-col gap-4 px-6 pb-6 pt-3 bg-slate-900/95 border-t border-white/10 animate-menu">

            {links.map((l) => {
              const active =
                l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);

              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`
                    relative text-sm font-medium magnet neon-hover
                    ${active ? "text-indigo-300" : "text-slate-300"}
                  `}
                >
                  {l.label}
                </Link>
              );
            })}

            <Link
              href="/barber-ardi"
              onClick={() => setOpen(false)}
              className="btn-ghost text-xs px-3 py-2 magnet neon-hover"
            >
              Bëj një termin
            </Link>

            <Link
              href="/dashboard"
              onClick={() => setOpen(false)}
              className="btn-primary text-xs px-3 py-2 magnet neon-hover"
            >
              Paneli
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
