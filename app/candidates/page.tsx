"use client";
import Link from "next/link";
import { useState } from "react";
import { CandidateForm } from "@/components/candidate-form";
import { stageNames, stages } from "@/lib/data";
import { useStore } from "@/lib/store";
export default function Candidates() {
  const { t, candidates, jobs } = useStore();
  const [q,setQ] = useState(""); const [stage,setStage] = useState(""); const [adding,setAdding] = useState(false);
  const shown = candidates.filter(c => (!stage || c.stage===stage) && c.name.join(" ").toLowerCase().includes(q.toLowerCase()));
  return <>
    <div className="flex justify-between gap-3"><h1 className="text-3xl font-extrabold">{t(["Candidates","المرشحون"])}</h1><button className="btn primary" onClick={()=>setAdding(true)}>{t(["Add candidate","إضافة مرشح"])}</button></div>
    {adding && <CandidateForm onDone={()=>setAdding(false)}/>}
    <div className="flex flex-wrap gap-3">
      <input className="field" value={q} onChange={e=>setQ(e.target.value)} placeholder={t(["Search by name","ابحث بالاسم"])}/>
      <select className="field" aria-label={t(["Stage","المرحلة"])} value={stage} onChange={e=>setStage(e.target.value)}><option value="">{t(["All stages","كل المراحل"])}</option>{stages.map(s=><option key={s} value={s}>{t(stageNames[s])}</option>)}</select>
    </div>
    <ul className="card divide-y divide-(--line) !py-0">
      {shown.map(c => <li key={c.id}><Link href={`/candidates/${c.id}`} className="flex justify-between gap-3 py-4"><span><b>{t(c.name)}</b><span className="block text-sm text-(--mute)">{t(jobs.find(j=>j.id===c.jobId)?.title ?? ["No job","بلا وظيفة"])}</span></span><span className="text-sm text-(--accent)">{t(stageNames[c.stage])}</span></Link></li>)}
      {!shown.length && <li className="py-8 text-center text-(--mute)">{t(["No candidates match these filters.","لا يوجد مرشحون مطابقون."])}</li>}
    </ul>
  </>;
}
