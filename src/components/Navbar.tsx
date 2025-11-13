"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const links = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/solutions", label: "Solutions" },
  { href: "/pricing", label: "Pricing" },
  { href: "/support", label: "Support" },
  { href: "/contact", label: "Contact" },
  { href: "/my-bookings", label: "My Bookings" }
];
export function Navbar(){
  const pathname = usePathname();
  return (
    <div className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="container-std flex items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-2 text-sm font-semibold">
          <div className="h-8 w-8 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-500 shadow-soft-3d" />
          <span>Book<span className="text-indigo-300">Me</span></span>
        </Link>
        <nav className="hidden gap-6 text-xs md:flex">
          {links.map(l=>{
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return <Link key={l.href} href={l.href} className={active ? "text-indigo-300" : "text-slate-300 hover:text-indigo-200"}>{l.label}</Link>
          })}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/barber-ardi" className="btn-ghost text-xs px-3 py-1.5 hidden md:inline-flex">Bëj një termin</Link>
          <Link href="/dashboard" className="btn-primary text-xs px-3 py-1.5">Paneli</Link>
        </div>
      </div>
    </div>
  );
}
