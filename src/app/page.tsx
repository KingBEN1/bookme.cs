"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, Star, ArrowRight, ShieldCheck, Zap, CalendarDays } from "lucide-react";

function useCounter(to: number, ms = 1200) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = 16;
    const inc = to / (ms / step);
    const id = setInterval(() => {
      start += inc;
      if (start >= to) {
        setN(to);
        clearInterval(id);
      } else setN(Math.floor(start));
    }, step);
    return () => clearInterval(id);
  }, [to, ms]);
  return n;
}

export default function Home() {
  const c1 = useCounter(1200);
  const c2 = useCounter(4800);
  const c3 = useCounter(99);

  return (
    <div className="flex flex-col gap-16 py-10 px-4 md:px-10">
      {/* HERO */}
      <section className="grid items-center gap-10 md:grid-cols-[1.3fr,1fr]">
        <div className="space-y-6">
          <span className="badge flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> Live demo • Për berberë, sallone, spa, auto
          </span>
          <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            Rezervime <span className="bg-gradient-to-r from-indigo-300 via-sky-300 to-purple-300 bg-clip-text text-transparent">të mençura</span> për biznesin tënd.
          </h1>
          <p className="max-w-xl text-xs sm:text-sm text-slate-300">
            Zëvendëso WhatsApp/telefonatat me një faqe publike ku klientët bookojnë vetë.
            Panel i pastër për ty, kujtesa automatike për ta.
          </p>
          <ul className="space-y-2 text-sm text-slate-300">
            {[
              "UI 3D e butë, micro-animacione",
              "SEO dhe ngarkim i shpejtë",
              "Provë 30 ditë pa kartelë",
            ].map((b) => (
              <li key={b} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-indigo-300" />
                {b}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/barber-ardi"
              aria-label="Bëj një termin tani"
              className="btn-primary flex items-center gap-1"
            >
              Bëj një termin tani <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/pricing"
              aria-label="Shiko çmimet"
              className="btn-ghost"
            >
              Shiko çmimet
            </Link>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Star className="h-4 w-4 text-amber-300" />
            <span>8/10 pronarë thonë se kanë 40% më pak telefonata pas 2 javësh (demo)</span>
          </div>
        </div>
        <div className="glass h-80 w-full p-5">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>Kalendari i termimeve</span>
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">Live demo</span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-[11px]">
            {["09:00", "09:30", "10:00", "10:30", "11:00", "12:00"].map((t, i) => (
              <div key={t} className="rounded-2xl bg-slate-900/90 px-3 py-2">
                <p className="text-[10px] text-slate-400">{t}</p>
                <p className="text-sm font-medium text-slate-100">Klienti {i + 1}</p>
                <p className="text-[10px] text-slate-400">Skin fade • Ardi</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Counters */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {[
          { n: c1, label: "biznese demo" },
          { n: c2, label: "rezervime të kryera" },
          { n: c3, label: "% kënaqësi e klientëve" },
        ].map((x, i) => (
          <div key={i} className="soft p-3 md:p-5 text-center">
            <p className="text-3xl font-semibold">
              {x.n}
              {i === 2 ? "%" : ""}
            </p>
            <p className="text-xs text-slate-400 mt-1">{x.label}</p>
          </div>
        ))}
      </section>

      {/* Value props */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {[
          {
            icon: CalendarDays,
            t: "Faqe publike",
            s: "Klientët bookojnë 24/7 — ti s'lodhesh me inbox.",
          },
          {
            icon: Zap,
            t: "Shpejtësi",
            s: "UI e lehtë, pa lag, mobile-first.",
          },
          {
            icon: ShieldCheck,
            t: "Siguri",
            s: "Strukturë solide; në prodhim: backups & audit trails.",
          },
        ].map((u, i) => {
          const Icon = u.icon;
          return (
            <div key={i} className="soft p-5 text-sm">
              <Icon className="mb-3 h-5 w-5 text-indigo-300" />
              <p className="font-medium">{u.t}</p>
              <p className="mt-1 text-xs text-slate-300">{u.s}</p>
            </div>
          );
        })}
      </section>

      {/* Testimonial */}
      <section className="glass p-6">
        <p className="text-sm text-slate-300">
          “E vendosa BookMe, dhe klientët tash bookojnë vetë. Shumë ma lehtë!” —{" "}
          <span className="text-slate-100">Barber Ardi</span>
        </p>
      </section>
    </div>
  );
}
