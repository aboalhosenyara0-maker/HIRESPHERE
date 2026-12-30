"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import type { L } from "@/lib/data";
import { useStore } from "@/lib/store";
export type FieldName = "name"|"email"|"password"|"message";
const rules = { name: z.string().trim().min(2), email: z.string().trim().email(), password: z.string().min(8), message: z.string().trim().min(10) };
const labels: Record<FieldName,[L,L]> = {
  name:[["Full name","الاسم الكامل"],["Enter at least 2 characters","أدخل حرفين على الأقل"]], email:[["Email","البريد الإلكتروني"],["Enter a valid email","أدخل بريدًا صحيحًا"]],
  password:[["Password","كلمة المرور"],["Use at least 8 characters","استخدم 8 أحرف على الأقل"]], message:[["Message","الرسالة"],["Write at least 10 characters","اكتب 10 أحرف على الأقل"]] };
export function PublicForm({ fields, action, onValid }: { fields: FieldName[]; action: L; onValid: (v: Record<FieldName,string>) => void }) {
  const { t } = useStore();
  const schema = z.object(Object.fromEntries(fields.map(f=>[f,rules[f]])));
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Record<string,string>>({ resolver: zodResolver(schema) });
  return <form noValidate className="card grid gap-3 max-w-lg" onSubmit={handleSubmit(v=>{ onValid(v as Record<FieldName,string>); reset(); })}>
    {fields.map(f=><label key={f} className="grid gap-1 text-sm">{t(labels[f][0])}
      {f==="message" ? <textarea rows={4} className="field" {...register(f)}/> : <input type={f==="name"?"text":f} className="field" {...register(f)}/>}
      {errors[f] && <span role="alert" className="text-red-500">{t(labels[f][1])}</span>}</label>)}
    <button className="btn primary">{t(action)}</button></form>;
}
