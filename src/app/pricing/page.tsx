import Link from "next/link";
export default function Pricing(){
  return (
    <div className="section">
      <h1 className="text-3xl font-semibold mb-2">Çmime të thjeshta</h1>
      <p className="text-sm text-slate-300 mb-6">Prova 30 ditë • pa kartelë • mund të anulosh kur të duash</p>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="soft p-5 text-sm"><p className="text-xs uppercase tracking-[0.2em] text-slate-400">Free</p><p className="mt-2 text-lg font-semibold">0€ / 30 ditë</p><ul className="mt-3 space-y-2 text-xs text-slate-300"><li>• 1 biznes</li><li>• 3 staf</li><li>• Rezervime të pakufizuara</li></ul><Link href="/barber-ardi" className="btn-primary mt-5 inline-flex">Provoje</Link></div>
        <div className="glass relative p-5 text-sm"><div className="absolute right-4 top-4 rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-semibold text-slate-900">Më e përdorura</div><p className="text-xs uppercase tracking-[0.2em] text-slate-300">Standard</p><p className="mt-2 text-lg font-semibold">€15 / muaj</p><ul className="mt-3 space-y-2 text-xs text-slate-200"><li>• 1 biznes, 6 staf</li><li>• Branding bazë</li><li>• Email reminders (prod)</li></ul><Link href="/contact" className="btn-primary mt-5 inline-flex">Fillo</Link></div>
        <div className="soft p-5 text-sm"><p className="text-xs uppercase tracking-[0.2em] text-slate-400">Premium</p><p className="mt-2 text-lg font-semibold">€25 / muaj</p><ul className="mt-3 space-y-2 text-xs text-slate-300"><li>• White-label</li><li>• Domain i dedikuar</li><li>• Support prioritar</li></ul><Link href="/contact" className="btn-primary mt-5 inline-flex">Kërko ofertë</Link></div>
      </div>
      <div className="mt-8 glass p-5 text-sm"><p className="font-medium">FAQ për çmime</p><ul className="mt-2 grid gap-2 md:grid-cols-2 text-xs text-slate-300"><li>• A kërkohet kontratë? — Jo.</li><li>• Si bëhet pagesa? — Faturim mujor.</li><li>• A ka skonto vjetore? — Po, me kërkesë.</li><li>• Si të kaloj nga Free? — Na shkruaj në /contact.</li></ul></div>
    </div>
  );
}
