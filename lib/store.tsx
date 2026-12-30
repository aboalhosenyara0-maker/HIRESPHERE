"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { seedCandidates, seedInterviews, toArabic, seedTeam, type Member, seedJobs, type Interview, type Candidate, type Job, type L } from "./data";
type State = { jobs: Job[]; candidates: Candidate[]; interviews: Interview[]; team: Member[]; read: string[]; profile: { name: string; email: string; title: string }; company: string; collapsed?: boolean; signedIn: boolean; alerts: { applications: boolean; interviews: boolean }; lang: "en"|"ar"; dark: boolean };
const initial: State = { jobs: seedJobs, candidates: seedCandidates, interviews: seedInterviews, team: seedTeam, read: [], profile: { name: "Aisha Rahman", email: "aisha@example.com", title: "Talent Lead" }, company: "HireSphere Demo Co.", signedIn: false, alerts: { applications: true, interviews: true }, lang: "en", dark: true };
type Ctx = State & { set: (p: Partial<State>) => void; t: (l: L) => string; tr: (s: string) => string };
const Store = createContext<Ctx | null>(null);
export function Provider({ children }: { children: ReactNode }) {
  const [s, setS] = useState(initial);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { const v = localStorage.getItem("hiresphere"); if (v) setS({ ...initial, ...JSON.parse(v) }); } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    const el = document.documentElement;
    el.lang = s.lang; el.dir = s.lang === "ar" ? "rtl" : "ltr"; el.classList.toggle("dark", s.dark);
    try { localStorage.setItem("hiresphere", JSON.stringify(s)); } catch { console.warn("HireSphere could not save to this browser."); }
  }, [s, ready]);
  const value: Ctx = { ...s, set: p => setS(o => ({ ...o, ...p, ...(p.candidates && { interviews: (p.interviews ?? o.interviews).filter(i => p.candidates!.some(c => c.id === i.candidateId)) }), ...(p.candidates && { candidates: p.candidates.map(c => { const old = o.candidates.find(x => x.id === c.id); return old && old.stage !== c.stage ? { ...c, history: [...(old.history ?? []), { stage: c.stage, at: Date.now() }] } : c; }) }) })), t: l => l[s.lang === "ar" ? 1 : 0], tr: v => s.lang === "ar" ? toArabic(v) : v };
  return <Store.Provider value={value}>{ready ? children : <div role="status" aria-label="Loading / جارٍ التحميل" className="min-h-screen grid place-items-center"><span className="size-10 rounded-full border-4 border-(--line) border-t-(--accent) animate-spin"/></div>}</Store.Provider>;
}
export function useStore() { const c = useContext(Store); if (!c) throw new Error("Provider missing"); return c; }
