export type Booking = {
  id: string; businessSlug: string; serviceId: number; serviceName: string;
  staffId: number; staffName: string; dateISO: string; time: string;
  customerName: string; customerPhone: string; customerEmail?: string;
  priceEUR?: number; status: "confirmed"|"pending"|"cancelled"; rating?: number;
};

const KEY="bookme_demo_bookings_v2";

export function getBookings():Booking[]{ if(typeof window==="undefined") return []; try{ return JSON.parse(localStorage.getItem(KEY)||"[]"); }catch{ return []; } }
export function saveBookings(list:Booking[]){ if(typeof window==="undefined") return; localStorage.setItem(KEY, JSON.stringify(list)); }
export function addBooking(b:Booking){ const list=getBookings(); list.push(b); saveBookings(list); }
export function updateBooking(id:string, patch:Partial<Booking>){ const list=getBookings(); const i=list.findIndex(x=>x.id===id); if(i>=0){ list[i]={...list[i],...patch}; saveBookings(list);} }
export function cancelBooking(id:string){ updateBooking(id,{ status:"cancelled" }); }
export function clearBookings(){ if(typeof window==="undefined") return; localStorage.removeItem(KEY); }

export function toCSV(rows:Booking[]):string{
  const header = ["id","businessSlug","serviceName","staffName","dateISO","time","customerName","customerPhone","customerEmail","priceEUR","status","rating"].join(",");
  const body = rows.map(r=>[r.id,r.businessSlug,r.serviceName,r.staffName,r.dateISO,r.time,r.customerName,r.customerPhone,r.customerEmail??"",r.priceEUR??"",r.status,r.rating??""].map(v=>`"${String(v).replaceAll('"','""')}"`).join(",")).join("\n");
  return header+"\n"+body;
}
