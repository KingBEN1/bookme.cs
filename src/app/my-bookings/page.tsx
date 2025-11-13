"use client";
import { useEffect, useMemo, useState } from "react";
import { getBookings, updateBooking, cancelBooking, type Booking } from "@/lib/bookings";
import { CalendarDays, Pencil, XCircle, Star } from "lucide-react";

export default function MyBookings(){
  const [phone,setPhone]=useState("");
  const [list,setList]=useState<Booking[]>([]);
  const [found,setFound]=useState<Booking[]>([]);

  useEffect(()=>{ setList(getBookings()); },[]);
  const search=()=>{ setFound(list.filter(b=>b.customerPhone.replace(/\s/g,"").endsWith(phone.replace(/\s/g,"")))); };

  const reschedule=(id:string)=>{
    const t=prompt("Shkruaj orën e re (p.sh. 13:30):");
    if(!t) return;
    updateBooking(id,{ time:t });
    setList(getBookings()); search();
    alert("Ora u përditësua (demo).");
  };
  const rate=(id:string)=>{
    const r=Number(prompt("Vlerëso 1-5 yje:"));
    if(!r||r<1||r>5) return;
    updateBooking(id,{ rating:r });
    setList(getBookings()); search();
  };
  const cancel=(id:string)=>{
    if(!confirm("Je i sigurt që do ta anulosh?")) return;
    cancelBooking(id);
    setList(getBookings()); search();
  };

  return (
    <div className="section">
      <h1 className="text-3xl font-semibold">Terminet e mia</h1>
      <p className="mt-1 text-sm text-slate-400">Shkruaj **fundin e numrit të telefonit** për t'i gjetur rezervimet e tua (demo).</p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="p.sh. 000" className="rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm outline-none"/>
        <button onClick={search} className="btn-primary text-sm">Kërko</button>
      </div>

      <div className="mt-6 grid gap-2 text-sm">
        {found.length===0 && <p className="text-xs text-slate-400">Asnjë rezultat. Krijo termin tek <b>/barber-ardi</b> dhe provo përsëri.</p>}
        {found.map(b=>(
          <div key={b.id} className="flex flex-wrap items-center justify-between rounded-2xl bg-slate-900/80 px-3 py-2">
            <div>
              <p className="font-medium">{b.time} • {b.customerName} • {b.businessSlug}</p>
              <p className="text-[11px] text-slate-400">{b.serviceName} • {b.staffName} • {new Date(b.dateISO).toLocaleDateString()} • status: {b.status}</p>
            </div>
            <div className="flex items-center gap-2 text-[11px]">
              <button onClick={()=>reschedule(b.id)} className="btn-ghost px-2 py-1"><Pencil className="h-3 w-3"/> Ndrysho orën</button>
              <button onClick={()=>rate(b.id)} className="btn-ghost px-2 py-1"><Star className="h-3 w-3"/> Vlerëso</button>
              <button onClick={()=>cancel(b.id)} className="btn-ghost px-2 py-1 text-rose-300"><XCircle className="h-3 w-3"/> Anulo</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
