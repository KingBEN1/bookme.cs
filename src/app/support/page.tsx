import { LifeBuoy, Mail, MessageSquare, Clock, ShieldCheck } from "lucide-react";
import Link from "next/link";
export default function Support(){
  const faqs = [
    { q:"A funksionon për berberë, salone, auto-service?", a:"Po. Sistemi është ndërtuar për çdo biznes me termine." },
    { q:"A është në shqip?", a:"Po. UI në AL/EN." },
    { q:"A ka provë falas?", a:"Po. Free 30 ditë, pa kartelë bankare." },
    { q:"A ka reminder SMS/email?", a:"Në demo shfaqet UI; në prodhim lidhet me Twilio/SendGrid." }
  ];
  return (
    <div className="section">
      <div className="glass mb-6 grid gap-4 p-6 md:grid-cols-4">
        <div className="flex items-center gap-3 rounded-2xl bg-slate-900/70 p-4"><LifeBuoy className="h-5 w-5 text-indigo-300"/><div><p className="font-semibold text-sm">FAQ</p><p className="text-xs text-slate-400">Përgjigje të shpejta</p></div></div>
        <div className="flex items-center gap-3 rounded-2xl bg-slate-900/70 p-4"><MessageSquare className="h-5 w-5 text-indigo-300"/><div><p className="font-semibold text-sm">Chat bot</p><p className="text-xs text-slate-400">Pyet poshtë djathtas</p></div></div>
        <div className="flex items-center gap-3 rounded-2xl bg-slate-900/70 p-4"><Clock className="h-5 w-5 text-indigo-300"/><div><p className="font-semibold text-sm">Orari</p><p className="text-xs text-slate-400">Hënë–Premte • 09:00–17:00</p></div></div>
        <Link href="/contact" className="flex items-center gap-3 rounded-2xl bg-slate-900/70 p-4 hover:bg-slate-900/80"><Mail className="h-5 w-5 text-indigo-300"/><div><p className="font-semibold text-sm">Kontakto ekipin</p><p className="text-xs text-slate-400">Formulari i shpejtë</p></div></Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2">{faqs.map((f)=>(<details key={f.q} className="soft p-4 text-sm"><summary className="cursor-pointer text-slate-100">{f.q}</summary><p className="mt-2 text-xs text-slate-300">{f.a}</p></details>))}</div>
      <div className="mt-8 soft p-5 text-xs text-slate-400 flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-indigo-300"/> Të dhënat në demo ruhen në pajisjen tuaj (localStorage).</div>
    </div>
  );
}
