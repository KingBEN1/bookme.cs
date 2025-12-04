"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { addBooking } from "@/lib/bookings";
import { CheckCircle2 } from "lucide-react";

const services = [
  { id: 1, name: "Prerje flokësh", duration: 30, priceEUR: 7 },
  { id: 2, name: "Prerje + mjekër", duration: 45, priceEUR: 10 },
  { id: 3, name: "Styling & wash", duration: 40, priceEUR: 9 },
];

const staff = [
  { id: 1, name: "Ardi", role: "Master Barber" },
  { id: 2, name: "Luan", role: "Barber" },
];

export default function Booking({ params }: { params: { slug: string } }) {
  const [step, setStep] = useState<number>(1);
  const [serviceId, setServiceId] = useState<number | null>(null);
  const [staffId, setStaffId] = useState<number | null>(null);
  const [dateISO, setDateISO] = useState<string>(new Date().toISOString().slice(0, 10));
  const [time, setTime] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [toast, setToast] = useState<string | null>(null);

  const next = () => setStep((s) => Math.min(5, s + 1));
  const back = () => setStep((s) => Math.max(1, s - 1));

  const confirm = () => {
    if (!serviceId || !staffId || !time || !form.name || !form.phone) return;
    const s = services.find((x) => x.id === serviceId)!;
    const st = staff.find((x) => x.id === staffId)!;
    addBooking({
      id: crypto.randomUUID(),
      businessSlug: params.slug,
      serviceId: s.id,
      serviceName: s.name,
      staffId: st.id,
      staffName: st.name,
      dateISO: dateISO + "T00:00:00.000Z",
      time: time,
      customerName: form.name,
      customerPhone: form.phone,
      customerEmail: form.email,
      priceEUR: s.priceEUR,
      status: "confirmed",
    });
    setStep(5);
    setToast("Rezervimi u konfirmua! (demo)");
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <div className="section">
      <header className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">bookme.app/{params.slug}</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">
            Barber Ardi{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">• Prishtinë</span>
          </h1>
          <p className="mt-1 text-sm text-slate-400">Rezervime online për prerje flokësh, mjekër dhe styling.</p>
        </div>
        <div className="soft flex items-center gap-3 px-4 py-3">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500" />
          <div className="text-xs">
            <p className="font-medium text-slate-100">Logo 3D</p>
            <p className="text-slate-400">Animacion i butë</p>
          </div>
        </div>
      </header>

      <nav className="soft mb-6 flex items-center gap-2 px-4 py-3 text-xs">
        {["Shërbimi", "Stafi", "Data & ora", "Të dhënat", "Konfirmimi"].map((l, i) => {
          const cur = i + 1;
          const done = step > cur;
          const active = step === cur;
          return (
            <div key={l} className="flex flex-1 items-center gap-2">
              <div
                className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] ${
                  done ? "bg-emerald-500 text-white" : active ? "bg-brand-500 text-white" : "bg-slate-800 text-slate-400"
                }`}
              >
                {done ? "✓" : cur}
              </div>
              <span className={active ? "text-slate-100" : "text-slate-400"}>{l}</span>
              {i < 4 && <div className="h-px flex-1 bg-slate-700/40" />}
            </div>
          );
        })}
      </nav>

      <main className="grid-2">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.section
              key="s1"
              className="glass p-4"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <h2 className="text-lg font-semibold">1. Zgjedh shërbimin</h2>
              <div className="mt-3 grid gap-3 md:grid-cols-3 text-xs">
                {services.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setServiceId(s.id)}
                    className={`rounded-2xl border px-3 py-3 text-left ${
                      serviceId === s.id ? "border-indigo-400 bg-indigo-500/20" : "border-white/10 bg-slate-900/70 hover:border-indigo-400/60"
                    }`}
                  >
                    <p className="text-sm font-medium text-slate-100">{s.name}</p>
                    <p className="mt-1 text-slate-400">
                      {s.duration} min • €{s.priceEUR}
                    </p>
                  </button>
                ))}
              </div>
            </motion.section>
          )}

          {step === 2 && (
            <motion.section
              key="s2"
              className="glass p-4"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <h2 className="text-lg font-semibold">2. Zgjedh stafin</h2>
              <div className="mt-3 grid gap-3 md:grid-cols-2 text-xs">
                {staff.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setStaffId(m.id)}
                    className={`flex items-center gap-3 rounded-2xl border px-3 py-3 ${
                      staffId === m.id ? "border-indigo-400 bg-indigo-500/20" : "border-white/10 bg-slate-900/70 hover:border-indigo-400/60"
                    }`}
                  >
                    <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500" />
                    <div>
                      <p className="text-sm font-medium text-slate-100">{m.name}</p>
                      <p className="text-slate-400">{m.role}</p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.section>
          )}

          {step === 3 && (
            <motion.section
              key="s3"
              className="glass p-4"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <h2 className="text-lg font-semibold">3. Zgjedh datën & orën</h2>
              <div className="grid gap-3 md:grid-cols-[1fr,1fr]">
                <div>
                  <label className="card-sub">Data</label>
                  <input
                    type="date"
                    value={dateISO}
                    onChange={(e) => setDateISO(e.target.value)}
                    className="mt-1 w-full rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="card-sub">Ora</label>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {["09:00", "09:30", "10:00", "10:30", "11:00", "12:00", "13:30", "14:00"].map((t) => (
                      <button
                        key={t}
                        onClick={() => setTime(t)}
                        className={`rounded-2xl px-3 py-1 ${
                          time === t ? "bg-brand-500 text-white" : "bg-slate-900/80 text-slate-200 hover:bg-slate-800"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.section>
          )}

          {step === 4 && (
            <motion.section
              key="s4"
              className="glass p-4"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <h2 className="text-lg font-semibold">4. Të dhënat e tua</h2>
              <div className="mt-3 grid gap-3 md:grid-cols-2 text-sm">
                <input
                  placeholder="Emri & mbiemri *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 outline-none md:col-span-2"
                />
                <input
                  placeholder="Numri i telefonit *"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 outline-none"
                />
                <input
                  placeholder="Email (opsionale)"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 outline-none"
                />
              </div>
            </motion.section>
          )}

          {step === 5 && (
            <motion.section
              key="s5"
              className="glass flex flex-col items-center justify-center gap-4 p-8 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <div className="rounded-full bg-emerald-500/20 p-4">
                <CheckCircle2 className="h-10 w-10 text-emerald-400" />
              </div>
              <h2 className="text-2xl font-semibold">Rezervimi u krye!</h2>
              <p className="max-w-md text-sm text-slate-400">
                Rezervimi u ruajt në pajisjen tuaj (demo). Mund ta shihni te <b>My Bookings</b> dhe në <b>Panel</b>.
              </p>
              <div className="flex gap-2">
                <Link href="/" className="btn-ghost text-xs">
                  Faqja kryesore
                </Link>
                <Link href="/my-bookings" className="btn-primary text-xs">
                  Shko te My Bookings
                </Link>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        <aside className="soft p-4 text-xs">
          <h3 className="text-sm font-semibold">Përmbledhje</h3>
          <div className="mt-3 space-y-3">
            <div className="rounded-2xl bg-slate-900/80 px-3 py-2">
              <p className="text-[11px] text-slate-400">Shërbimi</p>
              <p className="text-sm text-slate-100">{serviceId ? services.find((s) => s.id === serviceId)?.name : "Nuk është zgjedhur"}</p>
            </div>
            <div className="rounded-2xl bg-slate-900/80 px-3 py-2">
              <p className="text-[11px] text-slate-400">Stafi</p>
              <p className="text-sm text-slate-100">{staffId ? staff.find((m) => m.id === staffId)?.name : "Nuk është zgjedhur"}</p>
            </div>
            <div className="rounded-2xl bg-slate-900/80 px-3 py-2">
              <p className="text-[11px] text-slate-400">Data & ora</p>
              <p className="text-sm text-slate-100">
                {dateISO} • {time ?? "Nuk është zgjedhur"}
              </p>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-between gap-3">
            <button disabled={step === 1} onClick={back} className="btn-ghost disabled:opacity-40">
              Mbrapa
            </button>
            {step < 4 && (
              <button
                disabled={(step === 1 && !serviceId) || (step === 2 && !staffId) || (step === 3 && !time)}
                onClick={next}
                className="btn-primary disabled:opacity-40"
              >
                Vazhdo
              </button>
            )}
            {step === 4 && (
              <button
                disabled={!serviceId || !staffId || !time || !form.name || !form.phone}
                onClick={confirm}
                className="btn-primary disabled:opacity-40"
              >
                Konfirmo termin
              </button>
            )}
          </div>
        </aside>
      </main>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
