import { notFound } from "next/navigation";

const BUSINESS_DATA: Record<
  string,
  {
    name: string;
    city: string;
    description: string;
    services: { name: string; duration: string; price: string }[];
  }
> = {
  "barber-shpati": {
    name: "Barber Shpati",
    city: "Prishtinë",
    description:
      "Specialist i skin-fade dhe beard trim. Ofrojmë termin vetëm online — shërbim i shpejtë dhe profesional.",
    services: [
      { name: "Haircut", duration: "30 min", price: "7€" },
      { name: "Beard Trim", duration: "15 min", price: "5€" },
      { name: "Haircut + Beard", duration: "45 min", price: "10€" },
    ],
  },

  "gent-barber-studio": {
    name: "Gent Barber Studio",
    city: "Prizren",
    description:
      "Studio moderne për prerje dhe stilim, me rezervime ekskluzivisht online.",
    services: [
      { name: "Modern Cut", duration: "30 min", price: "8€" },
      { name: "Fade Fresh", duration: "25 min", price: "7€" },
    ],
  },

  "sallon-nora": {
    name: "Sallon NORA",
    city: "Ferizaj",
    description:
      "Styling flokësh, ngjyrosje, makeup profesional — vetëm me termin online.",
    services: [
      { name: "Ngjyrosje flokësh", duration: "120 min", price: "25€" },
      { name: "Makeup Event", duration: "60 min", price: "20€" },
    ],
  },

  "barber-rruga-b": {
    name: "Barber Rruga B",
    city: "Prishtinë",
    description:
      "Shërbim lagjeje me orare fleksibile dhe reminder SMS.",
    services: [
      { name: "Haircut", duration: "25 min", price: "6€" },
      { name: "Beard Trim", duration: "15 min", price: "4€" },
    ],
  },

  "arlinda-beauty": {
    name: "Beauty & Hair Studio Arlinda",
    city: "Gjakovë",
    description:
      "Flokë, makeup dhe paketa ditore me ofertë speciale.",
    services: [
      { name: "Makeup", duration: "60 min", price: "20€" },
      { name: "Hair Styling", duration: "40 min", price: "10€" },
    ],
  },

  // ——— SPA ———
  "relax-spa-prishtina": {
    name: "Relax Spa Prishtina",
    city: "Prishtinë",
    description:
      "Masazhe relaksuese, sauna, terapira — me termin 100% online.",
    services: [
      { name: "Masazh relaksues", duration: "60 min", price: "25€" },
      { name: "Couple Massage", duration: "90 min", price: "40€" },
    ],
  },

  "glow-beauty-studio": {
    name: "Glow Beauty Studio",
    city: "Pejë",
    description: "Lash, brows, skincare dhe trajtime profesionale.",
    services: [
      { name: "Lash Lift", duration: "45 min", price: "15€" },
      { name: "Brow Lamination", duration: "40 min", price: "12€" },
    ],
  },

  // ——— Auto-service ———
  "auto-servis-shqiponja": {
    name: "Auto Servis Shqiponja",
    city: "Prishtinë",
    description: "Servis i madh, ndërrim vajrash, filtre, diagnozë profesionale.",
    services: [
      { name: "Servis i madh", duration: "90 min", price: "35€" },
      { name: "Ndërrim vajrash", duration: "30 min", price: "10€" },
    ],
  },

  // ——— Courses ———
  "codekosova-academy": {
    name: "CodeKosova Academy",
    city: "Prishtinë",
    description: "Kurse programimi me mentor-time dhe trajnime praktike.",
    services: [
      { name: "Mentor-Time 1:1", duration: "60 min", price: "15€" },
      { name: "Kurs Frontend", duration: "120 min", price: "30€" },
    ],
  },
};

export default function BusinessPage({
  params,
}: {
  params: { slug: string };
}) {
  const business = BUSINESS_DATA[params.slug];

  if (!business) return notFound();

  return (
    <div className="section max-w-3xl">
      <div className="mb-6">
        <p className="uppercase text-xs tracking-[0.2em] text-slate-500">
          Demo • Booking Page
        </p>
        <h1 className="mt-2 text-3xl font-semibold">{business.name}</h1>
        <p className="text-sm text-slate-400">{business.city}</p>
        <p className="mt-3 text-slate-300">{business.description}</p>
      </div>

      <h2 className="text-xl font-medium mt-6 mb-4">Shërbimet</h2>

      <div className="grid gap-3">
        {business.services.map((s) => (
          <div
            key={s.name}
            className="glass p-4 flex items-center justify-between rounded-xl"
          >
            <div>
              <p className="font-medium">{s.name}</p>
              <p className="text-xs text-slate-400">
                {s.duration} • {s.price}
              </p>
            </div>

            <button className="btn-primary px-4 py-2 text-xs rounded-full">
              Rezervo
            </button>
          </div>
        ))}
      </div>

      <p className="text-[11px] text-slate-500 mt-6 opacity-50">
        *Demo rezervimesh — nuk ruhet asgjë.
      </p>
    </div>
  );
}
