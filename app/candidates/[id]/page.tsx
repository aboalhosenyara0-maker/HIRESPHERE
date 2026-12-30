"use client";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { CandidateForm } from "@/components/candidate-form";
import { details, stageNames, stages, type Stage } from "@/lib/data";
import { ask, toast } from "@/components/ui";
import { History } from "@/components/history";
import { useStore } from "@/lib/store";
export default function Profile() {
  const { id } = useParams<{ id: string }>(); const router = useRouter();
  const { t, tr, candidates, jobs, set } = useStore(); const [editing,setEditing] = useState(false);
  const c = candidates.find(x => x.id === Number(id));
  if (!c) return <p>{t(["Candidate not found.","المرشح غير موجود."])} <Link className="underline" href="/candidates">{t(["Back to candidates","العودة إلى المرشحين"])}</Link></p>;
  if (editing) return <CandidateForm candidate={c} onDone={()=>setEditing(false)}/>;
  const d = details(c); const job = t(jobs.find(j=>j.id===c.jobId)?.title ?? ["No job","بلا وظيفة"]);
  async function remove() {
    if (!await ask(t(["Delete this candidate?","حذف هذا المرشح؟"]))) return;
    set({ candidates: candidates.filter(x=>x.id!==c!.id) }); toast(t(["Candidate deleted","تم حذف المرشح"])); router.push("/candidates");
  }
  return <>
    <div className="flex flex-wrap gap-3 items-center justify-between"><div><h1 className="text-3xl font-extrabold">{t(c.name)}</h1><p className="text-(--mute)">{job}</p></div>
      <div className="flex gap-2"><select className="field" aria-label={t(["Status","الحالة"])} value={c.stage} onChange={e=>set({candidates:candidates.map(x=>x.id===c.id?{...x,stage:e.target.value as Stage}:x)})}>{stages.map(s=><option key={s} value={s}>{t(stageNames[s])}</option>)}</select>
      <button className="btn" onClick={()=>setEditing(true)}>{t(["Edit","تعديل"])}</button><button className="btn text-red-500" onClick={remove}>{t(["Delete","حذف"])}</button></div></div>
    <section className="card"><h2 className="font-bold mb-3">{t(["Resume","السيرة الذاتية"])}</h2>
      <dl className="grid sm:grid-cols-2 gap-4">{([[["Email","البريد الإلكتروني"],d.email],[["Experience (years)","الخبرة (بالسنوات)"],d.years],[["Skills","المهارات"],d.skills],[["Education","التعليم"],d.education],[["Applied for","تقدم إلى"],job]] as const).map(([l,v])=><div key={l[0]}><dt className="text-sm text-(--mute)">{t([...l])}</dt><dd dir="auto">{tr(String(v))}</dd></div>)}</dl></section>
    <History c={c}/>
  </>;
}
