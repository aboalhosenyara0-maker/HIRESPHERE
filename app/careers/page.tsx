"use client";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/lib/store";
export default function Careers() {
  const { t, tr, jobs, company } = useStore(); const [q,setQ] = useState("");
  const shown = jobs.filter(j=>j.open && [...j.title,...j.dept,...j.city].join(" ").toLowerCase().includes(q.toLowerCase()));
  return <><h1 className="text-3xl font-extrabold">{t(["Open jobs at","الوظائف المتاحة في"])} <bdi>{tr(company)}</bdi></h1>
    <input className="field w-full" value={q} onChange={e=>setQ(e.target.value)} placeholder={t(["Search by title, team or city","ابحث بالمسمى أو الفريق أو المدينة"])}/>
    <ul className="divide-y divide-(--line)">{shown.map(j=><li key={j.id}><Link href={`/careers/${j.id}`} className="block py-4"><b>{t(j.title)}</b><span className="block text-sm text-(--mute)">{t(j.dept)} | {t(j.city)}</span></Link></li>)}
      {!shown.length && <li className="py-8">{t(["No open jobs match your search.","لا توجد وظائف مطابقة."])}</li>}</ul></>;
}
