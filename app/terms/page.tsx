import Link from "next/link";

export const metadata = { title: "Terms" };

export default function Terms() {
  return <main className="mx-auto min-h-screen max-w-3xl px-5 py-16 sm:py-24"><Link href="/" className="text-xs font-bold uppercase tracking-[.16em] text-emerald-300">← Relay</Link><h1 className="mt-14 text-6xl font-bold tracking-[-.06em]">Demo terms</h1><div className="mt-8 space-y-5 leading-7 text-white/50"><p>Relay is a fictional product concept by Plex, not a live operations service. All names, requests, rules, suggestions, and outcomes are illustrative.</p><p>The interactive demo calls no AI model, sends no message, creates no task, and updates no external service. It is not a production authentication or automation system.</p><p>For questions, contact Plex through <a className="text-emerald-300" href="https://plex.ee/contact">plex.ee</a>.</p></div></main>;
}
