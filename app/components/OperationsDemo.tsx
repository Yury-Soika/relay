"use client";

import { ArrowLeft, ArrowRight, Bot, Check, CircleAlert, Inbox, ListFilter, RefreshCcw, Route, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

type Status = "review" | "ready" | "routed";
type Filter = "all" | Status;
type Item = {
  id: string; source: string; company: string; subject: string; summary: string;
  category: string; confidence: number; priority: string; rule: string; effect: string; status: Status;
};

const seed: Item[] = [
  { id: "REQ-1048", source: "Website form", company: "Northstar Services", subject: "New customer portal enquiry", summary: "A regional services team wants customers to submit work, follow progress, and retrieve documents without relying on email threads.", category: "Sales · Web application", confidence: 92, priority: "Standard", rule: "Product enquiry → discovery queue", effect: "Prepare a discovery task and draft acknowledgement. Nothing is sent automatically.", status: "review" },
  { id: "REQ-1047", source: "Support email", company: "Sample Customer", subject: "Unable to access account", summary: "The customer reports a sign-in problem after changing the email address associated with their account.", category: "Support · Account access", confidence: 97, priority: "Standard", rule: "Account issue → support queue", effect: "Create a support task containing the extracted context and response target.", status: "ready" },
  { id: "REQ-1046", source: "Customer portal", company: "Meridian Group", subject: "Change contract billing schedule", summary: "The request changes commercial terms and may affect an issued invoice and the next renewal date.", category: "Finance · Contract change", confidence: 68, priority: "High", rule: "Commercial change → mandatory owner approval", effect: "No billing or contract data may change until an authorised person confirms it.", status: "review" },
  { id: "REQ-1045", source: "Integration", company: "Field Team Demo", subject: "Completed visit requires follow-up", summary: "A completed field visit includes a follow-up flag and a customer-approved photo reference.", category: "Operations · Follow-up", confidence: 95, priority: "Standard", rule: "Completed visit + flag → operations task", effect: "Add a linked task to the fictional operations queue with a trace entry.", status: "routed" },
];

const status: Record<Status, { label: string; style: string }> = {
  review: { label: "Human review", style: "border-amber-300/25 bg-amber-300/10 text-amber-200" },
  ready: { label: "Ready to route", style: "border-cyan-300/25 bg-cyan-300/10 text-cyan-200" },
  routed: { label: "Routed in demo", style: "border-emerald-300/25 bg-emerald-300/10 text-emerald-200" },
};

export function OperationsDemo() {
  const [items, setItems] = useState(seed);
  const [selectedId, setSelectedId] = useState(seed[0].id);
  const [filter, setFilter] = useState<Filter>("all");
  const [notice, setNotice] = useState("Seeded demo loaded. No external systems are connected.");
  const selected = items.find((item) => item.id === selectedId) ?? items[0];
  const visible = useMemo(() => items.filter((item) => filter === "all" || item.status === filter), [filter, items]);

  function update(next: Status, message: string) {
    setItems((current) => current.map((item) => item.id === selected.id ? { ...item, status: next } : item));
    setNotice(message);
  }

  function reset() {
    setItems(seed); setSelectedId(seed[0].id); setFilter("all");
    setNotice("Demo reset to its original seeded state.");
  }

  return (
    <main className="min-h-screen">
      <div className="border-b border-white/10 bg-[#091412]">
        <div className="mx-auto flex min-h-16 max-w-[1500px] items-center justify-between gap-4 px-4 py-3 sm:px-7">
          <div className="flex min-w-0 items-center gap-3"><Link href="/" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 text-emerald-200" aria-label="Back to Relay overview"><ArrowLeft className="h-4 w-4" /></Link><div><p className="font-bold">Relay</p><p className="truncate text-[10px] uppercase tracking-[.15em] text-white/35">Interactive operations demo</p></div></div>
          <div className="flex items-center gap-2"><span className="hidden rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-200 sm:block">Seeded concept data</span><button type="button" onClick={reset} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/10 px-3 text-xs font-bold text-white/65"><RefreshCcw className="h-3.5 w-3.5" /> Reset</button></div>
        </div>
      </div>
      <section className="border-b border-white/10 bg-[#091412]"><div className="mx-auto grid max-w-[1500px] gap-7 px-4 py-8 sm:px-7 lg:grid-cols-[1fr_auto] lg:items-end"><div className="max-w-3xl"><p className="text-[10px] font-bold uppercase tracking-[.2em] text-emerald-300">Controlled AI-assisted workflow</p><h1 className="mt-3 text-3xl font-bold tracking-[-.04em] sm:text-5xl">From incoming request to accountable action.</h1><p className="mt-4 max-w-2xl text-sm leading-6 text-white/45">All suggestions and confidence values are predetermined. Explore the decision pattern without authentication, live AI, or external side effects.</p></div><div className="grid grid-cols-3 gap-2">{(["review", "ready", "routed"] as Status[]).map((key) => <div key={key} className="min-w-20 rounded-xl border border-white/10 bg-white/[.03] p-3 sm:min-w-28"><p className="text-[9px] uppercase tracking-wider text-white/35">{status[key].label}</p><p className="mt-2 text-2xl font-bold">{items.filter((item) => item.status === key).length}</p></div>)}</div></div></section>
      <div className="mx-auto grid max-w-[1500px] gap-5 px-4 py-6 sm:px-7 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
        <section aria-labelledby="queue" className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1715]">
          <div className="border-b border-white/10 p-5"><div className="flex items-center justify-between"><div className="flex items-center gap-2"><Inbox className="h-4 w-4 text-emerald-300" /><h2 id="queue" className="font-bold">Unified work queue</h2></div><ListFilter className="h-4 w-4 text-white/30" /></div><div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter work queue">{(["all", "review", "ready", "routed"] as Filter[]).map((key) => <button type="button" key={key} onClick={() => setFilter(key)} aria-pressed={filter === key} className={`min-h-9 rounded-lg border px-3 text-xs font-bold capitalize ${filter === key ? "border-emerald-300/40 bg-emerald-300/15 text-emerald-200" : "border-white/10 text-white/45"}`}>{key}</button>)}</div></div>
          <div className="space-y-2 p-3 sm:p-4">{visible.map((item) => <button type="button" key={item.id} onClick={() => setSelectedId(item.id)} aria-pressed={selected.id === item.id} className={`w-full rounded-xl border p-4 text-left ${selected.id === item.id ? "border-emerald-300/35 bg-emerald-300/[.08]" : "border-white/[.07] bg-white/[.02]"}`}><div className="flex items-start justify-between gap-3"><div className="min-w-0"><p className="text-[9px] uppercase tracking-[.14em] text-white/30">{item.id} · {item.source}</p><h3 className="mt-2 truncate text-sm font-bold">{item.subject}</h3><p className="mt-1 truncate text-xs text-white/35">{item.company}</p></div><span className={`shrink-0 rounded-full border px-2 py-1 text-[9px] font-bold uppercase tracking-wider ${status[item.status].style}`}>{status[item.status].label}</span></div></button>)}{!visible.length && <p className="rounded-xl border border-dashed border-white/10 p-10 text-center text-sm text-white/35">No requests have this state.</p>}</div>
        </section>
        <section aria-labelledby="detail" className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1715]">
          <div className="border-b border-white/10 p-5 sm:p-6"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-[9px] uppercase tracking-[.14em] text-white/30">{selected.id} · {selected.source}</p><h2 id="detail" className="mt-2 text-2xl font-bold">{selected.subject}</h2><p className="mt-1 text-sm text-white/35">{selected.company}</p></div><span className={`rounded-full border px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider ${status[selected.status].style}`}>{status[selected.status].label}</span></div></div>
          <div className="space-y-4 p-5 sm:p-6">
            <div className="rounded-xl border border-white/[.07] bg-white/[.025] p-4"><Label>Request summary</Label><p className="mt-3 text-sm leading-6 text-white/55">{selected.summary}</p></div>
            <div className="rounded-xl border border-cyan-300/15 bg-cyan-300/[.04] p-4 sm:p-5"><div className="flex items-center gap-2"><Bot className="h-4 w-4 text-cyan-200" /><h3 className="text-sm font-bold">Seeded AI suggestion</h3></div><div className="mt-4 grid gap-4 sm:grid-cols-3"><Fact label="Category" value={selected.category} /><Fact label="Priority" value={selected.priority} /><Fact label="Confidence" value={`${selected.confidence}% scenario value`} /></div><p className="mt-4 text-xs leading-5 text-cyan-50/45">Predetermined sample content—not a live model output. Production work would also record sources, model version, policy, and evaluation state.</p></div>
            <div className="grid gap-3 sm:grid-cols-2"><Card icon={<Route className="h-4 w-4" />} title="Deterministic rule" copy={selected.rule} /><Card icon={<ShieldCheck className="h-4 w-4" />} title="Permitted effect" copy={selected.effect} /></div>
            {selected.status === "review" && <div className="rounded-xl border border-amber-300/20 bg-amber-300/[.05] p-4"><div className="flex gap-3"><CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-200" /><div><h3 className="text-sm font-bold text-amber-100">A person must decide</h3><p className="mt-1 text-xs leading-5 text-amber-50/45">Approval changes only local browser state. Nothing is sent or updated elsewhere.</p></div></div><button type="button" onClick={() => update("ready", `${selected.id} approved locally and marked ready to route.`)} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-300 px-4 text-xs font-bold text-[#07100f]"><Check className="h-4 w-4" /> Approve suggestion</button></div>}
            {selected.status === "ready" && <div className="rounded-xl border border-cyan-300/20 bg-cyan-300/[.05] p-4"><h3 className="text-sm font-bold text-cyan-100">Approved for deterministic routing</h3><p className="mt-1 text-xs leading-5 text-cyan-50/45">Continue to simulate a downstream update and local trace entry.</p><button type="button" onClick={() => update("routed", `${selected.id} routed inside the browser demo. No external system was contacted.`)} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-cyan-300 px-4 text-xs font-bold text-[#07100f]">Route in demo <ArrowRight className="h-4 w-4" /></button></div>}
            {selected.status === "routed" && <div className="flex gap-3 rounded-xl border border-emerald-300/20 bg-emerald-300/[.05] p-4"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-200" /><div><h3 className="text-sm font-bold text-emerald-100">Local workflow complete</h3><p className="mt-1 text-xs leading-5 text-emerald-50/45">A production trace would also show destination IDs, timestamps, actor, payload version, and recovery state.</p></div></div>}
            <p role="status" aria-live="polite" className="min-h-5 text-xs text-emerald-200/60">{notice}</p>
          </div>
        </section>
      </div>
      <footer className="border-t border-white/10 px-5 py-6 text-center text-xs leading-6 text-white/30">Fictional concept. No live AI, customer data, messages, payments, or external updates. <Link href="/" className="text-emerald-300">About Relay</Link>.</footer>
    </main>
  );
}

function Label({ children }: { children: React.ReactNode }) { return <p className="text-[9px] font-bold uppercase tracking-[.16em] text-white/30">{children}</p>; }
function Fact({ label, value }: { label: string; value: string }) { return <div><p className="text-[9px] font-bold uppercase tracking-[.14em] text-cyan-50/30">{label}</p><p className="mt-1.5 text-xs font-semibold leading-5 text-cyan-50/70">{value}</p></div>; }
function Card({ icon, title, copy }: { icon: React.ReactNode; title: string; copy: string }) { return <div className="rounded-xl border border-white/[.07] bg-white/[.025] p-4"><div className="flex items-center gap-2 text-emerald-300">{icon}<h3 className="text-[10px] font-bold uppercase tracking-[.12em]">{title}</h3></div><p className="mt-3 text-xs leading-5 text-white/45">{copy}</p></div>; }
