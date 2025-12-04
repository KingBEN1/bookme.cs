"use client";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, SendHorizontal } from "lucide-react";

type Msg = { from: "user" | "bot"; text: string };
const kb: Record<string, string> = {
  pricing: "Free 30d • Standard €15/muaj • Premium €25/muaj (white-label, domain).",
  features: "Kalendar, staf, shërbime, faqe publike, analytics, reminder email/SMS (prod), chatbot, eksport CSV.",
  solutions: "Berber/salon/spa/auto/kurse: slot-e, kohëzgjatje, staf i shumëfishtë.",
  support: "FAQ në /support, formë në /contact. Onboarding 1:1.",
  booking: "Hapat: shërbim → staf → datë/ora → të dhëna → konfirmim. Përdor /my-bookings për anulim/ndryshim."
};

const answer = (q: string) => {
  const t = q.toLowerCase();
  if (t.includes("price") || t.includes("cmim") || t.includes("plan")) return kb.pricing;
  if (t.includes("feature") || t.includes("mund") || t.includes("cfar")) return kb.features;
  if (t.includes("solution") || t.includes("biznes")) return kb.solutions;
  if (t.includes("support") || t.includes("ndihm")) return kb.support;
  if (t.includes("book") || t.includes("termin") || t.includes("rezerv")) return kb.booking;
  return "Pyet për pricing, features, solutions, support, booking. Për ofertë: /contact.";
};

export function ChatBotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    { from: "bot", text: "Përshëndetje! Jam Booky 🤖. Si mund të ndihmoj?" }
  ]);
  const [isMobile, setIsMobile] = useState(false);

  const pane = useRef<HTMLDivElement>(null);

  // Scroll kur mesazhet ndryshojnë ose hapet
  useEffect(() => {
    pane.current?.scrollTo({ top: pane.current.scrollHeight });
  }, [messages, open]);

  // Kontroll responsive (mobile <768px)
  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth < 768);
    }
    handleResize(); // initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const send = () => {
    const t = input.trim();
    if (!t) return;
    setMessages((m) => [...m, { from: "user", text: t }, { from: "bot", text: answer(t) }]);
    setInput("");
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 text-xs">

      {/* Në mobile, nëse chat është mbyllur, shfaq vetëm butonin me ikonë */}
      {isMobile && !open ? (
        <button
          onClick={() => setOpen(true)}
          className="btn-primary h-10 rounded-full px-4 flex items-center gap-2 text-[11px]"
          aria-label="Open chat"
        >
          <MessageCircle className="h-4 w-4" /> Pyet Booky
        </button>

      ) : (
        /* Në desktop ose kur është hapur në mobile */
        <>
          {open && (
            <div className="mb-3 w-[320px] rounded-3xl border border-white/10 bg-slate-950/95 p-3 shadow-soft-3d backdrop-blur-xl">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[11px] font-semibold">Booky (demo)</p>
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-slate-800 px-2 text-[10px]"
                  aria-label="Close chat"
                >
                  mbyll
                </button>
              </div>
              <div
                ref={pane}
                className="mb-2 max-h-56 space-y-2 overflow-y-auto pr-1"
                aria-live="polite"
                aria-relevant="additions"
              >
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-3 py-1.5 ${
                        m.from === "user" ? "bg-brand-500 text-white" : "bg-slate-800 text-slate-100"
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder="Shkruaj pyetjen..."
                  className="flex-1 rounded-2xl border border-white/10 bg-slate-900/70 px-2 py-2 text-[11px] outline-none"
                  aria-label="Write your question"
                />
                <button
                  onClick={send}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 text-white"
                  aria-label="Send message"
                >
                  <SendHorizontal className="h-3 w-3" />
                </button>
              </div>
            </div>
          )}
          {!open && !isMobile && (
            <button
              onClick={() => setOpen(true)}
              className="btn-primary h-10 rounded-full px-4 flex items-center gap-2 text-[11px]"
              aria-label="Open chat"
            >
              <MessageCircle className="h-4 w-4" /> Pyet Booky
            </button>
          )}
        </>
      )}
    </div>
  );
}
