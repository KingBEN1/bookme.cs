"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CalendarDays, Euro, Scissors, Trash2, Filter, Download } from "lucide-react";
import { getBookings, clearBookings, type Booking, toCSV } from "@/lib/bookings";

export default function Dashboard(){
  const [bookings,setBookings]=useState<Booking[]>([]);
  const [q,setQ]=useState(""); // text filter
  const [staff,setStaff]=useState("all");
  const [status,setStatus]=useState("all");

  useEffect(()=>{ setBookings(getBookings()); },[]);

  const filtered = useMemo(()=>{
    return bookings.filter(b=>{
      const okText = q? (b.customerName.toLowerCase().includes(q.toLowerCase()) || b.serviceName.toLowerCase().includes(q.toLowerCase())) : true;
      const okStaff = staff==="all" || b.staffName===staff;
      const okStatus = status==="all" || b.status===status;
      return okText && okStaff && okStatus;
    });
  },[bookings,q,staff,status]);

  const stats=useMemo(()=>({ total:filtered.length, revenue:filtered.reduce((s,b)=>s+(b.priceEUR||0),0) }),[filtered]);

  const exportCSV=()=>{
    const csv = toCSV(filtered);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "bookings-export.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  const staffOptions = Array.from(new Set(bookings.map(b=>b.staffName)));

  return (
    <div className="section">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="text-3xl font-semibold">Paneli i biznesit</h1><p className="mt-1 text-sm text-slate-400">Rezervimet e ardhura nga faqja publike (demo localStorage).</p></div>
        <div className="flex items-center gap-2">
          <Link href="/barber-ardi" className="btn-ghost">Faqja publike</Link>
          <button onClick={()=>{ clearBookings(); setBookings([]); }} className="btn-ghost"><Trash2 className="h-4 w-4"/> Pastro demo</button>
        </div>
      </header>

      {/* Stats */}
      <section className="grid gap-4 md:grid-cols-3">
        <div className="soft p-4"><div className="flex items-center justify-between"><p className="text-xs text-slate-400">Rezervime</p><CalendarDays className="h-4 w-4 text-indigo-300"/></div><p className="mt-4 text-2xl font-semibold">{stats.total}</p></div>
        <div className="soft p-4"><div className="flex items-center justify-between"><p className="text-xs text-slate-400">Të ardhura (demo)</p><Euro className="h-4 w-4 text-indigo-300"/></div><p className="mt-4 text-2xl font-semibold">€{stats.revenue.toFixed(2)}</p></div>
        <div className="soft p-4"><div className="flex items-center justify-between"><p className="text-xs text-slate-400">Shërbimi i fundit</p><Scissors className="h-4 w-4 text-indigo-300"/></div><p className="mt-4 text-sm">{filtered.at(-1)?.serviceName ?? "—"}</p></div>
      </section>

      {/* Simple chart (SVG line) */}
      <section className="mt-6 glass p-4">
        <p className="text-sm font-semibold">Grafik i thjeshtë (rezervime / rendi)</p>
        <svg viewBox="0 0 300 100" className="mt-3 h-32 w-full rounded-2xl bg-slate-900/70">
          <polyline fill="none" stroke="currentColor" strokeWidth="2" points="0,80 60,60 120,70 180,40 240,50 300,30" />
        </svg>
      </section>

      {/* Filters */}
      <section className="mt-6 soft p-4">
        <div className="flex flex-wrap items-end gap-3">
          <div><label className="card-sub">Kërko</label><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Emër klienti ose shërbim" className="mt-1 rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm outline-none"/></div>
          <div><label className="card-sub">Stafi</label><select value={staff} onChange={e=>setStaff(e.target.value)} className="mt-1 rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm outline-none"><option value="all">Të gjithë</option>{staffOptions.map(s=>(<option key={s} value={s}>{s}</option>))}</select></div>
          <div><label className="card-sub">Statusi</label><select value={status} onChange={e=>setStatus(e.target.value)} className="mt-1 rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm outline-none"><option value="all">Të gjithë</option><option value="confirmed">Confirmed</option><option value="pending">Pending</option><option value="cancelled">Cancelled</option></select></div>
          <button onClick={exportCSV} className="btn-primary ml-auto text-sm"><Download className="h-4 w-4"/> Export CSV</button>
        </div>
      </section>

      {/* List */}
      <section className="mt-6 glass p-4">
        <h2 className="text-lg font-semibold">Rezervimet</h2>
        <div className="mt-3 grid gap-2 text-sm">
          {filtered.length===0 && <p className="text-xs text-slate-400">Asnjë e dhënë.</p>}
          {filtered.map(b=>(
            <div key={b.id} className="flex flex-wrap items-center justify-between rounded-2xl bg-slate-900/80 px-3 py-2">
              <div>
                <p className="font-medium">{b.time} • {b.customerName} • {b.businessSlug}</p>
                <p className="text-[11px] text-slate-400">{b.serviceName} • {b.staffName} • {new Date(b.dateISO).toLocaleDateString()} • status: {b.status} {typeof b.rating==="number" ? `• rating: ${b.rating}/5` : ""}</p>
              </div>
              <div className="text-[11px] text-slate-300">€{(b.priceEUR||0).toFixed(2)}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
