"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { kinds, statuses, type Interview, type L } from "@/lib/data";
import { ask, toast } from "@/components/ui";
import { useStore } from "@/lib/store";
const schema = z.object({ candidateId: z.coerce.number().positive(), interviewer: z.string().min(1), at: z.string().min(1), kind: z.string(), status: z.string(), rating: z.coerce.number().min(0).max(5), feedback: z.string() });
type Values = z.infer<typeof schema>;
function Editor({ item, done }: { item?: Interview; done: () => void }) {
  const { t, tr, candidates, interviews, team, set } = useStore();
  const interviewers = [...new Set([...team.map(m=>m.name), ...(item ? [item.interviewer] : [])])];
  const { register, handleSubmit, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { candidateId: candidates[0]?.id, interviewer: interviewers[0], at: "", kind: "video", status: "scheduled", feedback: "", ...item, rating: item?.rating ?? 0 } });
  const save = (v: Values) => { set({ interviews: item ? interviews.map(i=>i.id===item.id?{...v,id:item.id}:i) : [...interviews, {...v,id:Date.now()}] }); toast(t(["Interview saved","تم حفظ المقابلة"])); done(); };
  const select = (name: "kind"|"status", label: L, options: Record<string,L>) => <label className="grid gap-1 text-sm">{t(label)}<select className="field" {...register(name)}>{Object.entries(options).map(([k,l])=><option key={k} value={k}>{t(l)}</option>)}</select></label>;
  return <form noValidate onSubmit={handleSubmit(save)} className="card grid gap-3 sm:grid-cols-2">
    <label className="grid gap-1 text-sm">{t(["Candidate","المرشح"])}<select className="field" {...register("candidateId")}>{candidates.map(c=><option key={c.id} value={c.id}>{t(c.name)}</option>)}</select></label>
    <label className="grid gap-1 text-sm">{t(["Interviewer","المحاور"])}<select className="field" {...register("interviewer")}>{interviewers.map(n=><option key={n} value={n}>{tr(n)}</option>)}</select></label>
    <label className="grid gap-1 text-sm">{t(["Date and time","التاريخ والوقت"])}<input type="datetime-local" className="field" {...register("at")}/>{errors.at && <span role="alert" className="text-red-500">{t(["Choose a date and time","اختر التاريخ والوقت"])}</span>}</label>
    {select("kind",["Type","النوع"],kinds)}{select("status",["Status","الحالة"],statuses)}
    <label className="grid gap-1 text-sm">{t(["Rating (0 means not rated)","التقييم (0 يعني بلا تقييم)"])}<input type="number" min={0} max={5} className="field" {...register("rating")}/>{errors.rating && <span role="alert" className="text-red-500">0 - 5</span>}</label>
    <label className="grid gap-1 text-sm sm:col-span-2">{t(["Feedback","الملاحظات"])}<textarea className="field" {...register("feedback")}/></label>
    <div className="flex gap-2"><button className="btn primary">{t(["Save interview","حفظ المقابلة"])}</button><button type="button" className="btn" onClick={done}>{t(["Close","إغلاق"])}</button></div>
  </form>;
}
export default function Interviews() {
  const { t, tr, lang, interviews, candidates, set } = useStore();
  const [editing,setEditing] = useState<Interview|"new"|null>(null);
  return <>
    <div className="flex justify-between gap-3"><h1 className="text-3xl font-extrabold">{t(["Interviews","المقابلات"])}</h1><button className="btn primary" onClick={()=>setEditing("new")}>{t(["Schedule interview","جدولة مقابلة"])}</button></div>
    {editing && <Editor key={editing==="new"?"new":editing.id} item={editing==="new"?undefined:editing} done={()=>setEditing(null)}/>}
    <ul className="card divide-y divide-(--line) !py-0">{[...interviews].sort((a,b)=>b.at.localeCompare(a.at)).map(i => <li key={i.id} className="flex flex-wrap items-center gap-3 py-4">
      <div className="flex-1 min-w-52"><b>{t(candidates.find(c=>c.id===i.candidateId)?.name ?? ["Removed candidate","مرشح محذوف"])}</b><p className="text-sm text-(--mute)">{new Date(i.at).toLocaleString(lang==="ar"?"ar-AE":"en-GB",{dateStyle:"medium",timeStyle:"short"})} | {t(kinds[i.kind])} | <bdi>{tr(i.interviewer)}</bdi></p>{i.feedback && <p className="text-sm" dir="auto">{i.rating ? `${i.rating}/5 ` : ""}{tr(i.feedback)}</p>}</div>
      <span className="text-sm">{t(statuses[i.status])}</span><button className="btn" onClick={()=>setEditing(i)}>{t(["Edit","تعديل"])}</button>
      {i.status==="scheduled" && <button className="btn text-red-500" onClick={async()=>{ if(await ask(t(["Cancel this interview?","إلغاء هذه المقابلة؟"]))) set({interviews:interviews.map(x=>x.id===i.id?{...x,status:"cancelled"}:x)}); }}>{t(["Cancel interview","إلغاء المقابلة"])}</button>}
    </li>)}{!interviews.length && <li className="py-8 text-center text-(--mute)">{t(["No interviews yet. Schedule the first one.","لا توجد مقابلات. جدول أول مقابلة."])}</li>}</ul>
  </>;
}
