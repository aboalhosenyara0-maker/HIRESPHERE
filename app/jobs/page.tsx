"use client";
import Link from "next/link";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { JobForm } from "@/components/job-form";
import { jobTypes } from "@/lib/data";
import { ask, toast } from "@/components/ui";
import { useStore } from "@/lib/store";
export default function Jobs() {
  const { t, jobs, candidates, set } = useStore();
  const [status, setStatus] = useState(""); const [dept, setDept] = useState(""); const [q, setQ] = useState(""); const [city, setCity] = useState(""); const [type, setType] = useState(""); const [adding, setAdding] = useState(false);
  const shown = jobs.filter(j => (!status || String(j.open)===status) && (!dept || j.dept[0]===dept) && (!city || j.city[0]===city) && (!type || (j.type ?? "full")===type) && [...j.title,...j.dept,...j.city].join(" ").toLowerCase().includes(q.toLowerCase()));
  async function remove(id: number) {
    if (await ask(t(["Delete this job and its applications?","حذف هذه الوظيفة وطلباتها؟"])))
      { toast(t(["Job deleted","تم حذف الوظيفة"])); set({ jobs: jobs.filter(j=>j.id!==id), candidates: candidates.filter(c=>c.jobId!==id) }); }
  }
  return <>
    <h1 className="text-3xl font-extrabold">{t(["Jobs","الوظائف"])}</h1>
    <div className="flex flex-wrap gap-3 justify-between">
      <input className="field" value={q} onChange={e=>setQ(e.target.value)} placeholder={t(["Search jobs","ابحث في الوظائف"])}/>
      <select className="field" aria-label={t(["Status","الحالة"])} value={status} onChange={e=>setStatus(e.target.value)}><option value="">{t(["All statuses","كل الحالات"])}</option><option value="true">{t(["Published","منشورة"])}</option><option value="false">{t(["Draft","مسودة"])}</option></select>
      <select className="field" aria-label={t(["Department","القسم"])} value={dept} onChange={e=>setDept(e.target.value)}><option value="">{t(["All departments","كل الأقسام"])}</option>{[...new Map(jobs.map(j=>[j.dept[0],j.dept])).values()].map(d=><option key={d[0]} value={d[0]}>{t(d)}</option>)}</select>
      <select className="field" aria-label={t(["Location","الموقع"])} value={city} onChange={e=>setCity(e.target.value)}><option value="">{t(["All locations","كل المواقع"])}</option>{[...new Map(jobs.map(j=>[j.city[0],j.city])).values()].map(d=><option key={d[0]} value={d[0]}>{t(d)}</option>)}</select>
      <select className="field" aria-label={t(["Employment type","نوع التوظيف"])} value={type} onChange={e=>setType(e.target.value)}><option value="">{t(["All types","كل الأنواع"])}</option>{Object.entries(jobTypes).map(([k,l])=><option key={k} value={k}>{t(l)}</option>)}</select>
      <button className="btn primary" onClick={()=>setAdding(true)}>{t(["Create job","إنشاء وظيفة"])}</button>
    </div>
    {adding && <JobForm done={()=>setAdding(false)}/>}
    <ul className="card divide-y divide-(--line) !py-0">
      {shown.map(j => <li key={j.id} className="flex flex-wrap items-center gap-3 py-4">
        <div className="flex-1 min-w-48"><Link href={`/jobs/${j.id}`} className="font-bold underline-offset-4 hover:underline">{t(j.title)}</Link><p className="text-sm text-(--mute)">{t(j.dept)} | {t(j.city)}</p></div>
        <span className="text-sm">{t(["Applications","الطلبات"])}: {candidates.filter(c=>c.jobId===j.id).length}</span>
        <button className={`btn ${j.open?"":"primary"}`} onClick={()=>{ toast(j.open?t(["Job unpublished","أُلغي نشر الوظيفة"]):t(["Job published","نُشرت الوظيفة"])); set({jobs:jobs.map(x=>x.id===j.id?{...x,open:!x.open}:x)}); }}>{j.open?t(["Unpublish","إلغاء النشر"]):t(["Publish","نشر"])}</button>
        <button className="btn" aria-label={t(["Delete job","حذف الوظيفة"])} onClick={()=>remove(j.id)}><Trash2 size={16}/></button>
      </li>)}
      {!shown.length && <li className="py-8 text-center text-(--mute)">{t(["No jobs match your search.","لا توجد وظائف مطابقة."])}</li>}
    </ul>
  </>;
}
