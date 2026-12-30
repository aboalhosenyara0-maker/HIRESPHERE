"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { useStore } from "@/lib/store";
const pop = { initial:{opacity:0,y:8,scale:.98}, animate:{opacity:1,y:0,scale:1}, exit:{opacity:0,y:8,scale:.98} };
export const toast = (message: string) => window.dispatchEvent(new CustomEvent("toast",{detail:message}));
export const ask = (message: string) => new Promise<boolean>(done => window.dispatchEvent(new CustomEvent("ask",{detail:{message,done}})));
type Question = { message: string; done: (ok: boolean) => void };
export function UIHost() {
  const { t } = useStore(); const [note,setNote] = useState(""); const [q,setQ] = useState<Question|null>(null);
  useEffect(() => {
    let timer = 0;
    const onToast = (e: Event) => { setNote((e as CustomEvent<string>).detail); clearTimeout(timer); timer = window.setTimeout(()=>setNote(""),3000); };
    const onAsk = (e: Event) => setQ((e as CustomEvent<Question>).detail);
    window.addEventListener("toast",onToast); window.addEventListener("ask",onAsk);
    return () => { clearTimeout(timer); window.removeEventListener("toast",onToast); window.removeEventListener("ask",onAsk); };
  }, []);
  const answer = (ok: boolean) => { q?.done(ok); setQ(null); };
  return <>
    <AnimatePresence>{q && <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" onKeyDown={e=>e.key==="Escape"&&answer(false)}>
      <motion.div {...pop} role="alertdialog" aria-modal="true" aria-label={q.message} className="card max-w-sm w-full"><p className="mb-4">{q.message}</p><div className="flex justify-end gap-2"><button autoFocus className="btn" onClick={()=>answer(false)}>{t(["Keep","تراجع"])}</button><button className="btn primary" onClick={()=>answer(true)}>{t(["Confirm","تأكيد"])}</button></div></motion.div></motion.div>}</AnimatePresence>
    <div role="status" className="fixed bottom-4 end-4 z-50"><AnimatePresence>{note && <motion.p {...pop} className="card shadow-lg">{note}</motion.p>}</AnimatePresence></div>
  </>;
}
export function Dropdown({ label, name, children }: { label: ReactNode; name: string; children: ReactNode }) {
  const [open,setOpen] = useState(false); const path = usePathname();
  useEffect(()=>setOpen(false),[path]);
  return <div className="relative" onBlur={e=>{ if(!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }} onKeyDown={e=>e.key==="Escape"&&setOpen(false)}>
    <button className="btn" aria-label={name} aria-expanded={open} onClick={e=>{ e.currentTarget.focus(); setOpen(!open); }}>{label}</button>
    <AnimatePresence>{open && <motion.div {...pop} className="card absolute end-0 mt-2 w-64 z-40 shadow-xl !p-2">{children}</motion.div>}</AnimatePresence></div>;
}
export function Search() {
  const { t, jobs, candidates, team } = useStore(); const [q,setQ] = useState(""); const path = usePathname();
  useEffect(()=>setQ(""),[path]);
  const term = q.trim().toLowerCase();
  const results = term ? [...jobs.map(j=>({key:`j${j.id}`,href:`/jobs/${j.id}`,l:j.title})), ...candidates.map(c=>({key:`c${c.id}`,href:`/candidates/${c.id}`,l:c.name})), ...team.map(m=>({key:`t${m.id}`,href:"/team",l:[m.name,m.name] as [string,string]}))].filter(r=>r.l.join(" ").toLowerCase().includes(term)).slice(0,8) : [];
  return <div className="relative flex-1 min-w-40 me-auto max-w-md" onKeyDown={e=>e.key==="Escape"&&setQ("")}>
    <input type="search" className="field w-full" value={q} onChange={e=>setQ(e.target.value)} placeholder={t(["Search jobs, candidates, team","ابحث في الوظائف والمرشحين والفريق"])}/>
    {term && <div className="card absolute inset-x-0 mt-2 z-40 shadow-xl !p-2">{results.map(r=><Link key={r.key} href={r.href} onClick={()=>setQ("")} className="block p-2 rounded hover:bg-(--line)">{t(r.l)}</Link>)}{!results.length && <p className="p-2">{t(["No results","لا توجد نتائج"])}</p>}</div>}
  </div>;
}
