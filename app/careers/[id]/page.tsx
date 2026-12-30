"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { PublicForm } from "@/components/public-form";
import { useStore } from "@/lib/store";
export default function PublicJob() {
  const { id } = useParams<{id:string}>(); const { t, jobs, candidates, set } = useStore(); const [sent,setSent] = useState(false);
  const job = jobs.find(j=>j.id===Number(id) && j.open);
  if (!job) return <p>{t(["This job is not open.","هذه الوظيفة غير متاحة."])} <Link href="/careers" className="underline">{t(["See open jobs","تصفح الوظائف"])}</Link></p>;
  return <><h1 className="text-3xl font-extrabold">{t(job.title)}</h1><p className="text-(--mute)">{t(job.dept)} | {t(job.city)}</p>
    <p className="max-w-2xl" dir="auto">{job.description ?? t([`You will join our ${job.dept[0]} team, own meaningful work and collaborate across the company.`,`ستنضم إلى فريق ${job.dept[1]} وتتولى مهام مؤثرة بالتعاون مع فرق الشركة.`])}</p>
    {sent ? <p role="status" className="card">{t(["Application saved in this demo. You can find it in the company dashboard.","تم حفظ الطلب في هذا العرض التجريبي، ويظهر في لوحة الشركة."])}</p>
      : <PublicForm fields={["name","email"]} action={["Apply","قدّم الآن"]} onValid={v=>{ set({candidates:[{id:Date.now(),name:[v.name,v.name],email:v.email,jobId:job.id,stage:"applied",years:0,skills:"Not provided",education:"Not provided"},...candidates]}); setSent(true); }}/>}</>;
}
