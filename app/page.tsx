import { ArrowRight, Bot, Braces, CheckCircle2, Route, ScanSearch, ShieldCheck } from "lucide-react";
import Link from "next/link";

const stages = [
  { icon: ScanSearch, number: "01", title: "Capture", copy: "Bring forms, email, portal events, and integrations into one accountable intake layer." },
  { icon: Bot, number: "02", title: "Structure", copy: "Prepare a category, priority, summary, and context suggestion—with confidence visible." },
  { icon: ShieldCheck, number: "03", title: "Control", copy: "Apply explicit rules and keep higher-impact decisions behind human approval." },
  { icon: Route, number: "04", title: "Route", copy: "Create downstream work with actors, timestamps, destinations, and recovery state." },
];

export default function Home() {
  return (
    <main>
      <div className="border-b border-white/10 bg-[#091412] px-4 py-2 text-center text-[10px] font-bold uppercase tracking-[.18em] text-emerald-100/55">Fictional interactive product concept by Plex · Seeded data only</div>
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#07100f]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-5 px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-300 font-black text-[#07100f]">R</span><span className="font-bold tracking-[-.03em]">Relay</span></Link>
          <nav className="hidden items-center gap-7 text-xs font-semibold text-white/60 md:flex" aria-label="Main navigation"><a href="#system">System</a><a href="#controls">Controls</a><a href="https://plex.ee/work/relay">Case study</a></nav>
          <Link href="/demo" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-300 px-4 text-xs font-bold text-[#07100f]">Open demo <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </header>
      <section className="relay-grid relative overflow-hidden border-b border-white/10">
        <div className="absolute left-1/2 top-20 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-emerald-400/10 blur-[120px]" />
        <div className="relative mx-auto grid min-h-[82vh] max-w-[1400px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.22em] text-emerald-300">Operational intelligence · Under control</p>
            <h1 className="mt-6 max-w-4xl text-[clamp(3.7rem,7vw,7.6rem)] font-bold leading-[.9] tracking-[-.065em]">Turn requests into accountable work.</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-emerald-50/55">Relay connects fragmented intake to clear decisions, controlled automation, and a traceable operational record—without hiding judgment inside a black box.</p>
            <div className="mt-9 flex flex-wrap gap-3"><Link href="/demo" className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-emerald-300 px-6 text-xs font-bold uppercase tracking-[.13em] text-[#07100f]">Explore seeded demo <ArrowRight className="h-4 w-4" /></Link><a href="#system" className="inline-flex min-h-12 items-center rounded-xl border border-white/15 px-6 text-xs font-bold uppercase tracking-[.13em] text-white/75">See how it works</a></div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-[#0b1715]/90 p-4 shadow-[0_40px_100px_rgba(0,0,0,.4)] sm:p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4"><div><p className="text-xs font-bold">Incoming work</p><p className="mt-1 text-[10px] uppercase tracking-[.15em] text-white/35">Live system pattern</p></div><span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-[10px] font-bold text-emerald-200">4 open</span></div>
            <div className="mt-4 space-y-3">{[
              ["REQ-1048", "New customer portal enquiry", "Human review", "text-amber-200"],
              ["REQ-1047", "Unable to access account", "Ready to route", "text-cyan-200"],
              ["REQ-1046", "Change billing schedule", "Approval required", "text-amber-200"],
            ].map(([id, title, status, colour], index) => <div key={id} className={`rounded-2xl border p-4 ${index === 0 ? "border-emerald-300/30 bg-emerald-300/[.07]" : "border-white/[.07] bg-white/[.02]"}`}><p className="text-[9px] uppercase tracking-[.14em] text-white/35">{id} · Multi-source intake</p><div className="mt-2 flex items-center justify-between gap-4"><strong className="text-sm">{title}</strong><span className={`shrink-0 text-[10px] font-bold ${colour}`}>{status}</span></div></div>)}</div>
            <div className="mt-4 grid grid-cols-2 gap-3"><div className="rounded-2xl border border-cyan-300/15 bg-cyan-300/[.04] p-4"><Bot className="h-4 w-4 text-cyan-200" /><p className="mt-8 text-[10px] uppercase tracking-wider text-white/35">Suggested structure</p><p className="mt-1 text-sm font-bold">92% confidence</p></div><div className="rounded-2xl border border-emerald-300/15 bg-emerald-300/[.04] p-4"><Braces className="h-4 w-4 text-emerald-200" /><p className="mt-8 text-[10px] uppercase tracking-wider text-white/35">Rule outcome</p><p className="mt-1 text-sm font-bold">Approval gate</p></div></div>
          </div>
        </div>
      </section>
      <section id="system" className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-emerald-300">One controlled system</p><h2 className="mt-4 max-w-3xl text-4xl font-bold tracking-[-.05em] sm:text-6xl">Useful automation starts with visible decisions.</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{stages.map(({ icon: Icon, number, title, copy }) => <article key={number} className="rounded-3xl border border-white/10 bg-[#0b1715] p-6"><div className="flex items-center justify-between"><Icon className="h-5 w-5 text-emerald-300" /><span className="text-xs font-bold text-white/25">{number}</span></div><h3 className="mt-16 text-2xl font-bold">{title}</h3><p className="mt-4 text-sm leading-6 text-emerald-50/45">{copy}</p></article>)}</div>
      </section>
      <section id="controls" className="border-y border-white/10 bg-[#0a1513]">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:items-center"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-emerald-300">Designed around responsibility</p><h2 className="mt-4 text-4xl font-bold tracking-[-.05em] sm:text-6xl">Automate the routine. Escalate the consequential.</h2><p className="mt-6 max-w-xl leading-7 text-emerald-50/50">Relay is a product pattern for teams that need faster handling without losing ownership of sensitive decisions.</p></div><ul className="space-y-3">{["Confidence thresholds remain visible", "Human approval for high-impact changes", "Deterministic rules after suggestion", "Actors and destinations recorded", "Recovery states designed before automation"].map((item) => <li key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.025] p-5 text-sm font-semibold"><CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-300" />{item}</li>)}</ul></div>
      </section>
      <section className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28"><div className="rounded-[2.5rem] bg-emerald-300 p-8 text-[#07100f] sm:p-14"><p className="text-xs font-bold uppercase tracking-[.18em]">Interactive scenario</p><div className="mt-6 flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><h2 className="max-w-4xl text-4xl font-bold tracking-[-.055em] sm:text-6xl">Inspect every suggestion, approval, and route.</h2><Link href="/demo" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#07100f] px-6 text-xs font-bold uppercase tracking-[.13em] text-white">Open demo <ArrowRight className="h-4 w-4" /></Link></div></div></section>
      <footer className="border-t border-white/10 px-5 py-10 sm:px-8"><div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-8 sm:flex-row sm:items-end"><div><p className="font-bold">Relay</p><p className="mt-2 text-sm text-white/35">A fictional operations-product concept designed and built by Plex.</p></div><div className="flex gap-5 text-xs text-white/45"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><a href="https://plex.ee/work/relay">Plex case study</a></div></div></footer>
    </main>
  );
}
