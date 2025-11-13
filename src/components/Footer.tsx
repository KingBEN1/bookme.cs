import { color } from "framer-motion";
import Link from "next/link";
export function Footer(){
  return (
    <footer className="mt-12 border-t border-white/10">
      <div className="container-std grid gap-6 py-8 text-xs text-slate-400 md:grid-cols-4">
        <div>
          <p className="font-semibold text-slate-200">BookMe</p>
          <p className="mt-1">Rezervime të mençura për Kosovë & Shqipëri.</p>
          <p className="mt-2 text-slate-500">created by <span className="text-indigo-300">Creative Space</span></p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Link href="/features" className="hover:text-indigo-300">Features</Link>
          <Link href="/solutions" className="hover:text-indigo-300">Solutions</Link>
          <Link href="/pricing" className="hover:text-indigo-300">Pricing</Link>
          <Link href="/support" className="hover:text-indigo-300">Support</Link>
          <Link href="/contact" className="hover:text-indigo-300">Contact</Link>
          <Link href="/my-bookings" className="hover:text-indigo-300">My Bookings</Link>
        </div>
        <div>
          <p className="font-medium text-slate-200">Company</p>
          <ul className="mt-2 space-y-2">
            <li>Rreth nesh</li><li>Karriera</li><li>Blog</li><li>Privatësia</li>
          </ul>
        </div>
        <form className="soft p-4">
          <p className="font-medium text-slate-200">Newsletter</p>
          <input placeholder="Email-i yt" className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 outline-none"/>
          <button className="btn-primary mt-3 w-full justify-center">Subscribe</button>
        </form>
      </div>
    </footer>
  );
}
