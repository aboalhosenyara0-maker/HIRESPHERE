"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { details, type Candidate, type L } from "@/lib/data";
import { toast } from "./ui";
import { useStore } from "@/lib/store";
const schema = z.object({ name: z.string().trim().min(2), email: z.string().trim().email(), jobId: z.coerce.number().positive(), years: z.coerce.number().int().min(0).max(50), skills: z.string().trim().min(2), education: z.string().trim().min(2) });
type Values = z.infer<typeof schema>;
const fields: [Exclude<keyof Values,"jobId">, L, L][] = [
  ["name",["Full name","الاسم الكامل"],["Enter at least 2 characters","أدخل حرفين على الأقل"]],
  ["email",["Email","البريد الإلكتروني"],["Enter a valid email","أدخل بريدًا صحيحًا"]],
  ["years",["Years of experience","سنوات الخبرة"],["Enter a whole number from 0 to 50","أدخل عددًا صحيحًا من 0 إلى 50"]],
  ["skills",["Skills","المهارات"],["Enter at least one skill","أدخل مهارة واحدة على الأقل"]],
  ["education",["Education","التعليم"],["Enter the education","أدخل المؤهل"]]];
export function CandidateForm({ candidate, onDone }: { candidate?: Candidate; onDone: () => void }) {
  const { t, jobs, candidates, set } = useStore();
  const d = candidate ? details(candidate) : undefined;
  const { register, handleSubmit, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema),
    defaultValues: candidate && d ? { ...d, name: t(candidate.name), jobId: candidate.jobId } : { jobId: jobs[0]?.id } });
  const save = ({ name, ...v }: Values) => {
    const label: L = candidate && name === t(candidate.name) ? candidate.name : [name, name];
    set({ candidates: candidate ? candidates.map(c => c.id===candidate.id ? { ...c, ...v, name: label } : c) : [{ id: Date.now(), stage: "applied", name: label, ...v }, ...candidates] });
    toast(t(["Candidate saved","تم حفظ المرشح"])); onDone();
  };
  return <form noValidate onSubmit={handleSubmit(save)} className="card grid gap-3 sm:grid-cols-2">
    {fields.map(([key,label,error]) => <label key={key} className="grid gap-1 text-sm">{t(label)}
      <input className="field" type={key==="email"?"email":key==="years"?"number":"text"} {...register(key)}/>
      {errors[key] && <span role="alert" className="text-red-500">{t(error)}</span>}</label>)}
    <label className="grid gap-1 text-sm">{t(["Job","الوظيفة"])}<select className="field" {...register("jobId")}>{jobs.map(j=><option key={j.id} value={j.id}>{t(j.title)}</option>)}</select>
      {errors.jobId && <span role="alert" className="text-red-500">{t(["Choose a job","اختر وظيفة"])}</span>}</label>
    <div className="sm:col-span-2 flex gap-2"><button className="btn primary">{t(["Save candidate","حفظ المرشح"])}</button><button type="button" className="btn" onClick={onDone}>{t(["Cancel","إلغاء"])}</button></div>
  </form>;
}
