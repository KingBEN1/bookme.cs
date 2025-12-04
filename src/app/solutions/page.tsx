import Link from "next/link";
import { Scissors, Sparkles, CarFront, GraduationCap } from "lucide-react";

const industries = [
  {
    slug: "berber-sallone",
    title: "Berber & sallone",
    desc: "Menaxho orare të shumta, staf, dhe paketa shërbimesh.",
    icon: Scissors,
  },
  {
    slug: "spa-beauty",
    title: "Spa & beauty",
    desc: "Kohëzgjatje fleksibël, bundle treatments, kalendar i pastër.",
    icon: Sparkles,
  },
  {
    slug: "auto-service",
    title: "Auto-service",
    desc: "Rezervo sipas punimeve (goma, servis) me kohë të ndryshme.",
    icon: CarFront,
  },
  {
    slug: "kurse-trajnime",
    title: "Kurse & trajnime",
    desc: "Seanca individuale/grup; lista pjesëmarrësve.",
    icon: GraduationCap,
  },
];

export default function Solutions() {
  return (
    <div className="section px-4 md:px-10">
      <h1 className="text-3xl font-semibold mb-2">Zgjidhje sipas industrisë</h1>
      <p className="text-sm text-slate-300 mb-6">
        Zgjidh kategorinë tënde dhe shiko si mund të duket lista e bizneseve që përdorin BookMe (demo).
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
        {industries.map((c) => {
          const Icon = c.icon;
          return (
            <Link
              key={c.slug}
              href={`/solutions/${c.slug}`}
              className="glass group flex flex-col justify-between p-4 text-sm transition-transform hover:-translate-y-1 hover:shadow-soft-3d"
              aria-label={`Shiko bizneset demo për ${c.title}`}
            >
              <div>
                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/80 to-purple-500/80 shadow-soft-3d">
                  <Icon className="h-4 w-4 text-slate-50" />
                </div>
                <p className="font-medium text-slate-100">{c.title}</p>
                <p className="mt-1 text-xs text-slate-300">{c.desc}</p>
              </div>
              <div className="mt-4 flex items-center justify-between text-[11px] text-slate-400">
                <span>Shiko bizneset demo</span>
                <span className="rounded-full bg-slate-900/70 px-2 py-1 text-[10px] text-indigo-300 group-hover:bg-indigo-500/20 transition-colors">
                  Demo list
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 soft p-5 text-sm">
        <p className="font-medium">Workflow tipik (për çdo industri):</p>
        <ul className="mt-2 grid grid-cols-1 gap-2 md:grid-cols-2 text-xs text-slate-300">
          <li>• Klienti hap linkun publik</li>
          <li>• Zgjedh shërbimin / stafin</li>
          <li>• Zgjedh slot-in e lirë</li>
          <li>• Konfirmon — shfaqet në panel</li>
        </ul>
      </div>
    </div>
  );
}
