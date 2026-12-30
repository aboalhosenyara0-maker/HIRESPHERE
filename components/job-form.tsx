"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { jobTypes, type Job, type L } from "@/lib/data";
import { useStore } from "@/lib/store";
import { toast } from "./ui";
const text = z.string().trim();
const schema = z.object({ title: text.min(3), dept: text.min(2), city: text.min(2), type: text, description: text.min(30), open: z.boolean() });
export function JobForm({ job, done }: { job?: Job; done: () => void }) {
  const { t, jobs, set } = useStore();
  const { register, handleSubmit, formState: { errors } } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema), defaultValues: job ? { title: t(job.title), dept: t(job.dept), city: t(job.city), type: job.type ?? "full", open: job.open, description: job.description ?? t([`Join our ${job.dept[0]} team as a ${job.title[0]} and own meaningful work.`,`انضم إلى فريق ${job.dept[1]} في وظيفة ${job.title[1]} وتولَّ مهام مؤثرة.`]) } : { type: "full", open: false } });
  const pair = (key: "dept"|"city", v: string): L => jobs.map(j=>j[key]).find(l=>l.includes(v)) ?? [v,v];
  const input = (k: "title"|"dept"|"city", label: L) => <label className="grid gap-1 text-sm">{t(label)}<input className="field" {...register(k)}/>{errors[k] && <span role="alert" className="text-red-500">{t(["This field is too short","هذا الحقل قصير جدًا"])}</span>}</label>;
  return <form noValidate className="card grid gap-3 sm:grid-cols-2" onSubmit={handleSubmit(v=>{ const next = {...v,id:job?.id ?? Date.now(),title:(job && v.title===t(job.title) ? job.title : [v.title,v.title]) as L,dept:pair("dept",v.dept),city:pair("city",v.city)}; set({jobs: job ? jobs.map(j=>j.id===job.id?next:j) : [next,...jobs]}); toast(job ? t(["Changes saved","تم حفظ التغييرات"]) : t(["Job created","تم إنشاء الوظيفة"])); done(); })}>
    {input("title",["Job title","المسمى الوظيفي"])}{input("dept",["Department","القسم"])}{input("city",["Location","الموقع"])}
    <label className="grid gap-1 text-sm">{t(["Employment type","نوع التوظيف"])}<select className="field" {...register("type")}>{Object.entries(jobTypes).map(([k,l])=><option key={k} value={k}>{t(l)}</option>)}</select></label>
    <label className="grid gap-1 text-sm sm:col-span-2">{t(["Description","الوصف"])}<textarea rows={4} className="field" {...register("description")}/>{errors.description && <span role="alert" className="text-red-500">{t(["Write at least 30 characters","اكتب 30 حرفًا على الأقل"])}</span>}</label>
    <label className="flex gap-2"><input type="checkbox" {...register("open")}/>{t(["Publish now","انشر الآن"])}</label>
    <div className="flex gap-2 justify-end"><button type="button" className="btn" onClick={done}>{t(["Cancel","إلغاء"])}</button><button className="btn primary">{job ? t(["Save changes","حفظ التغييرات"]) : t(["Create job","إنشاء وظيفة"])}</button></div>
  </form>;
}
