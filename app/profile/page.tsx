"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import type { L } from "@/lib/data";
import { useStore } from "@/lib/store";
const schema = z.object({ name: z.string().trim().min(2), email: z.string().trim().email(), title: z.string().trim().min(2) });
export default function Profile() {
  const { t, profile, set } = useStore(); const [saved,setSaved] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema), defaultValues: profile });
  const fields: ["name"|"email"|"title",L][] = [["name",["Full name","الاسم الكامل"]],["email",["Email","البريد الإلكتروني"]],["title",["Job title","المسمى الوظيفي"]]];
  return <>
    <h1 className="text-3xl font-extrabold">{t(["Profile settings","إعدادات الملف الشخصي"])}</h1>
    <form noValidate onChange={()=>setSaved(false)} onSubmit={handleSubmit(v=>{ set({profile:v}); setSaved(true); })} className="card grid gap-3 max-w-xl">
      {fields.map(([k,l])=><label key={k} className="grid gap-1">{t(l)}<input className="field" {...register(k)}/>{errors[k] && <span role="alert" className="text-red-500 text-sm">{t(["Check this field.","تحقق من هذا الحقل."])}</span>}</label>)}
      <button className="btn primary">{t(["Save profile","حفظ الملف"])}</button><p role="status">{saved && t(["Profile saved","تم حفظ الملف"])}</p>
    </form>
  </>;
}
