import Link from "next/link";
import { notFound } from "next/navigation";

type Business = {
  name: string;
  city: string;
  tagline: string;
  slug: string;
};

const CATEGORIES: Record<
  string,
  { title: string; intro: string; businesses: Business[] }
> = {
  "berber-sallone": {
    title: "Berber & sallone",
    intro:
      "Shembuj berberësh dhe sallonesh në Kosovë që mund të përdornin BookMe për rezervime online (demo).",
    businesses: [
      {
        name: "Barber Ylli",
        city: "Prishtinë",
        tagline: "Skin fade & beard specialist, orar i plotë gjithë ditën.",
        slug: "barber-shpati",
      },
      {
        name: "Gent Barber Studio",
        city: "Prizren",
        tagline: "Prerje moderne, termin vetëm online – pa pritje në radhë.",
        slug: "gent-barber-studio",
      },
      {
        name: "Sallon NORA",
        city: "Ferizaj",
        tagline: "Flokë, ngjyrosje, styling për evente – rezervime me slot-e.",
        slug: "sallon-nora",
      },
      {
        name: "Barber Rruga B",
        city: "Prishtinë",
        tagline: "Shërbim i shpejtë për lagjen, me reminder SMS (në prodhim).",
        slug: "barber-rruga-b",
      },
      {
        name: "Beauty & Hair Studio Arlinda",
        city: "Gjakovë",
        tagline: "Paketa flokë + makeup, rezervime të kombinuara.",
        slug: "arlinda-beauty",
      },
    ],
  },

  "spa-beauty": {
    title: "Spa & beauty",
    intro:
      "Spa dhe beauty studio që menaxhojnë masazhe, facial, paketa ditore – çdo shërbim me kohëzgjatje të ndryshme.",
    businesses: [
      {
        name: "Relax Spa Prishtina",
        city: "Prishtinë",
        tagline: "Masazhe, sauna, paketë couple – rezervime me kalendar ditor.",
        slug: "relax-spa-prishtina",
      },
      {
        name: "Glow Beauty Studio",
        city: "Pejë",
        tagline:
          "Lash, brows, skincare – për secilin shërbim kohëzgjatje e saktë.",
        slug: "glow-beauty-studio",
      },
      {
        name: "Crystal Wellness",
        city: "Prizren",
        tagline: "Detox, spa ditore, gift-vouchers me termin online.",
        slug: "crystal-wellness",
      },
      {
        name: "Orchid Spa",
        city: "Gjilan",
        tagline: "Pako javore & mujore, klientë që kthehen automatikisht.",
        slug: "orchid-spa",
      },
      {
        name: "Aroma Beauty Bar",
        city: "Mitrovicë",
        tagline: "Nail & beauty studio me orar të mbushur, pa telefonata.",
        slug: "aroma-beauty-bar",
      },
    ],
  },

  "auto-service": {
    title: "Auto-service",
    intro:
      "Auto-servise që planifikojnë ndërrim gomash, servis të madh, diagnozë – me slot-e kohore që nuk bllokohen.",
    businesses: [
      {
        name: "Auto Servis Shqiponja",
        city: "Prishtinë",
        tagline: "Servis i madh, vaj, filtre – rezervim 1 orë slot.",
        slug: "auto-servis-shqiponja",
      },
      {
        name: "SpeedFix Garage",
        city: "Fushë Kosovë",
        tagline: "Ndërrim gomash sezonale, rezervim 20 min për çdo veturë.",
        slug: "speedfix-garage",
      },
      {
        name: "Master Auto Lab",
        city: "Gjakovë",
        tagline: "Diagnostifikim elektronik me termin të caktuar.",
        slug: "master-auto-lab",
      },
      {
        name: "Rruga e Vetures",
        city: "Ferizaj",
        tagline: "Servis i shpejtë për fre, amortizatorë, kontroll teknik.",
        slug: "rruga-e-vetures",
      },
      {
        name: "City Vulcanizer PRO",
        city: "Prizren",
        tagline: "Rezervime të shpejta për goma – pa radhë në borë.",
        slug: "city-vulcanizer-pro",
      },
    ],
  },

  "kurse-trajnime": {
    title: "Kurse & trajnime",
    intro:
      "Qendra trajnimesh që menaxhojnë orë individuale dhe grupe: IT, gjuhë, art, vallëzim.",
    businesses: [
      {
        name: "CodeKosova Academy",
        city: "Prishtinë",
        tagline: "Kurse programimi – rezervim mentor-time 1:1.",
        slug: "codekosova-academy",
      },
      {
        name: "Art Studio Illyria",
        city: "Prizren",
        tagline: "Pikturë & vizatim për fëmijë dhe të rritur.",
        slug: "art-studio-illyria",
      },
      {
        name: "DanceLab",
        city: "Mitrovicë",
        tagline: "Grup-trajnime me orar fiks + prova individuale.",
        slug: "dancelab",
      },
      {
        name: "English Center Prishtina",
        city: "Prishtinë",
        tagline: "Speaking sessions me rezervim 30–60 min.",
        slug: "english-center-prishtina",
      },
      {
        name: "TechPoint Training",
        city: "Gjilan",
        tagline: "Trajnime digjitale për biznese, slot-e sipas ekipit.",
        slug: "techpoint-training",
      },
    ],
  },
};

export default function SolutionsCategoryPage({
  params,
}: {
  params: { category: string };
}) {
  const data = CATEGORIES[params.category];

  if (!data) {
    return notFound();
  }

  return (
    <div className="section">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
            Solutions • {params.category}
          </p>
          <h1 className="mt-1 text-3xl font-semibold">{data.title}</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">{data.intro}</p>
        </div>
        <Link
          href="/solutions"
          className="btn-ghost text-xs px-3 py-1.5 rounded-full"
        >
          ← Kthehu te të gjitha industrinë
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {data.businesses.map((b) => (
          <div
            key={b.slug}
            className="glass group flex flex-col justify-between p-4 text-sm transition-transform hover:-translate-y-1 hover:shadow-soft-3d"
          >
            <div>
              <div className="mb-3 h-10 w-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 shadow-soft-3d" />
              <p className="font-medium text-slate-100">{b.name}</p>
              <p className="text-xs text-slate-400">{b.city}</p>
              <p className="mt-2 text-xs text-slate-300">{b.tagline}</p>
            </div>
            <div className="mt-4 flex items-center justify-between text-[11px] text-slate-400">
              <span>Demo listë biznesesh</span>
              <Link
                href={`/bizneset/${b.slug}`}
                className="btn-primary text-[11px] px-3 py-1 rounded-full"
              >
                Book now
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
