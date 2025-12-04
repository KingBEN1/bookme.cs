import {
  CalendarDays,
  Bell,
  Users,
  Scissors,
  BarChart3,
  Mail,
  Smartphone,
  Sparkles,
  Play,
} from "lucide-react";
import Link from "next/link";

export default function Features() {
  const blocks = [
    {
      icon: CalendarDays,
      title: "Kalendar fleksibël",
      desc: "Pamje ditore/javore, filtra sipas stafit, ngjyra sipas shërbimit.",
    },
    {
      icon: Users,
      title: "Staf & orare",
      desc: "Menaxho orët e punës, pushime, shërbime të caktuara për secilin.",
    },
    {
      icon: Scissors,
      title: "Shërbime të qarta",
      desc: "Kohëzgjatje, çmime, përshkrime — duke shmangur gabimet.",
    },
    { icon: Bell, title: "Reminders", desc: "24h para terminit (email/SMS në prodhim)." },
    {
      icon: BarChart3,
      title: "Analytics",
      desc: "Bookings mujore, kthime, shërbimet top.",
    },
    {
      icon: Smartphone,
      title: "Faqe publike",
      desc: "Slug unik (p.sh. /barber-ardi), mobile-first.",
    },
    {
      icon: Mail,
      title: "Notifikime",
      desc: "Konfirmim + link anulimi/ndryshimi (prod).",
    },
    {
      icon: Sparkles,
      title: "UI moderne",
      desc: "Micro-animacione, 3D i butë, glassmorphism.",
    },
  ];

  return (
    <div className="section px-4 md:px-10">
      <header className="mb-8">
        <p className="badge inline-block">Features</p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-semibold">
          Gjithçka për rezervime — pa komplikime.
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-slate-300">
          Video demo + screenshots (placeholder) më poshtë.
        </p>
      </header>

      <div className="glass p-5 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3 text-sm">
          <Play className="h-5 w-5 text-indigo-300" />
          <span>Video demo (placeholder)</span>
        </div>
        <Link href="/barber-ardi" className="btn-primary text-xs">
          Provo live
        </Link>
      </div>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {blocks.map((b) => {
          const Icon = b.icon;
          return (
            <div key={b.title} className="soft p-5 text-sm">
              <Icon className="mb-3 h-5 w-5 text-indigo-300" />
              <p className="font-medium">{b.title}</p>
              <p className="mt-1 text-xs text-slate-300">{b.desc}</p>
            </div>
          );
        })}
      </section>

      <section className="mt-10 glass p-6">
        <h2 className="text-xl font-semibold">Si duket një rezervim?</h2>
        <ol className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-4 text-sm">
          {[
            "Zgjedh shërbimin",
            "Zgjedh stafin",
            "Data & ora",
            "Të dhënat & konfirmim",
          ].map((s, i) => (
            <li key={s} className="rounded-2xl bg-slate-900/70 p-3">
              {i + 1}. {s}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
