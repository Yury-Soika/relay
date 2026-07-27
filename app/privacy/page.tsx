import Link from "next/link";

export const metadata = { title: "Privacy" };

export default function Privacy() {
  return <main className="mx-auto min-h-screen max-w-3xl px-5 py-16 sm:py-24"><Link href="/" className="text-xs font-bold uppercase tracking-[.16em] text-emerald-300">← Relay</Link><h1 className="mt-14 text-6xl font-bold tracking-[-.06em]">Privacy</h1><div className="mt-8 space-y-5 leading-7 text-white/50"><p>This fictional portfolio demonstration does not request, transmit, or store personal data. All displayed organisations, requests, decisions, and confidence values are seeded examples.</p><p>Workflow changes exist only in browser memory and disappear when the page is refreshed.</p><p>For questions, contact Plex through <a className="text-emerald-300" href="https://plex.ee/contact">plex.ee</a>.</p></div></main>;
}
