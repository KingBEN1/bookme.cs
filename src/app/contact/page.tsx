"use client";
import { useState } from "react";
export default function Contact(){
  const [ok,setOk]=useState(false);
  const [f,setF]=useState({ business:"", name:"", phone:"", email:"", city:"", message:"" });
  return (
    <div className="section max-w-4xl">
      <h1 className="text-3xl font-semibold">Na shkruaj</h1>
      <p className="mt-2 text-sm text-slate-300">Trego biznesin tënd dhe çfarë kërkon; kthehemi shpejt me ofertë.</p>
      <div className="mt-6 grid gap-6 md:grid-cols-[1.2fr,1fr]">
        <form onSubmit={(e)=>{e.preventDefault(); setOk(true);}} className="glass space-y-4 p-5 text-sm">
          <div className="grid gap-3 md:grid-cols-2">
            <input required value={f.business} onChange={e=>setF({...f,business:e.target.value})} placeholder="Emri i biznesit *" className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 outline-none"/>
            <input required value={f.name} onChange={e=>setF({...f,name:e.target.value})} placeholder="Emri yt *" className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 outline-none"/>
            <input required value={f.phone} onChange={e=>setF({...f,phone:e.target.value})} placeholder="Numri i telefonit *" className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 outline-none"/>
            <input value={f.email} onChange={e=>setF({...f,email:e.target.value})} placeholder="Email (opsionale)" className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 outline-none"/>
            <input value={f.city} onChange={e=>setF({...f,city:e.target.value})} placeholder="Qyteti" className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 outline-none md:col-span-2"/>
            <textarea required rows={5} value={f.message} onChange={e=>setF({...f,message:e.target.value})} placeholder="Përshkruaj shërbimet, stafin, volumin e termineve..." className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 outline-none md:col-span-2"/>
          </div>
          <button className="btn-primary">Dërgo</button>
          {ok && <p className="text-xs text-emerald-300">Mesazhi u dërgua (demo).</p>}
        </form>
        <aside className="soft p-5 text-sm">
          <p className="font-medium">Informacione</p>
          <ul className="mt-2 space-y-2 text-xs text-slate-300">
            <li>• Orari: Hënë–Premte 09:00–17:00</li>
            <li>• Gjuha: AL / EN</li>
            <li>• Onboarding 1:1</li>
          </ul>
          <div className="mt-4 h-44 rounded-2xl border border-white/10 bg-slate-900/80 p-3 text-xs text-slate-400">Harta / lokacion (placeholder)</div>
        </aside>
      </div>
    </div>
  );
}
