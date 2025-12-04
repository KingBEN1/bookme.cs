"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      className="mt-12 border-t border-white/10 bg-slate-900/60 backdrop-blur-md"
    >
      <div className="container-std grid gap-8 py-8 text-sm text-slate-400 md:grid-cols-4">

        {/* Column 1: Brand & info */}
        <div className="select-none">
          <p className="font-extrabold text-slate-100 text-lg tracking-wide">BookMe</p>
          <p className="mt-1 leading-relaxed text-slate-300 max-w-xs">
            Rezervime të mençura për Kosovë & Shqipëri.
          </p>
          <p className="mt-4 text-slate-500 text-xs font-light">
            created by <span className="text-indigo-400 font-semibold">Creative Space</span>
          </p>
        </div>

        {/* Column 2: Navigation links */}
        <nav aria-label="Quick links" className="grid grid-cols-2 gap-3">
          {[
            ["Features", "/features"],
            ["Solutions", "/solutions"],
            ["Pricing", "/pricing"],
            ["Support", "/support"],
            ["Contact", "/contact"],
            ["My Bookings", "/my-bookings"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="relative inline-block text-slate-300 hover:text-indigo-400 hover:underline underline-offset-4
                transition-all duration-200 transform hover:scale-105 cursor-pointer"
            >
              {label}
              <span
                aria-hidden="true"
                className="absolute left-0 -bottom-1 h-[2px] w-0 rounded-full bg-gradient-to-r from-indigo-400 to-purple-500
                  transition-all duration-300 group-hover:w-full"
              />
            </Link>
          ))}
        </nav>

        {/* Column 3: Company info */}
        <div className="select-none">
          <p className="font-semibold text-slate-200 mb-3 tracking-wide ">Company</p>
          <ul className="space-y-2 text-slate-300">
            {["Rreth nesh", "Karriera", "Blog", "Privatësia"].map((item) => (
              <li
                key={item}
                className="hover:text-indigo-400 transition transform duration-200 hover:scale-105 cursor-pointer"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <form className="soft p-4 max-w-xs w-full" onSubmit={(e) => e.preventDefault()}>
          <label
            htmlFor="footer-newsletter"
            className="block font-semibold text-slate-200 mb-2 cursor-pointer select-none hover:scale-105 transition-transform duration-200"
          >
            Newsletter
          </label>

          <input
            id="footer-newsletter"
            type="email"
            placeholder="Email-i yt"
            className="w-full rounded-2xl border border-white/20 bg-slate-800/80 px-4 py-3 text-sm text-slate-100
              outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/50"
            required
          />

          <button
            type="submit"
            className="btn-primary mt-4 w-full py-3 font-semibold text-white
              bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600
              shadow-lg shadow-indigo-500/30 hover:shadow-indigo-600/50
              transition transform hover:scale-105 active:scale-95 cursor-pointer rounded-2xl"
          >
            Subscribe
          </button>
        </form>
      </div>
    </motion.footer>
  );
}
