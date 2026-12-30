"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { roles } from "@/lib/data";
import { ask } from "@/components/ui";
import { useStore } from "@/lib/store";
const schema = z.object({ name: z.string().trim().min(2), email: z.string().trim().email(), role: z.string() });
export default function Team() {
  const { t, tr, team, set } = useStore();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema), defaultValues: { name:"", email:"", role:"recruiter" } });
  const options = Object.entries(roles).map(([k,l])=><option key={k} value={k}>{t(l)}</option>);
  return <>
    <h1 className="text-3xl font-extrabold">{t(["Team","الفريق"])}</h1>
    <form noValidate className="card flex flex-wrap gap-3" onSubmit={handleSubmit(v=>{ set({team:[...team,{...v,id:Date.now()}]}); reset(); })}>
      <input className="field" placeholder={t(["Full name","الاسم الكامل"])} {...register("name")}/><input type="email" className="field" placeholder={t(["Email","البريد الإلكتروني"])} {...register("email")}/>
      <select className="field" aria-label={t(["Role","الدور"])} {...register("role")}>{options}</select><button className="btn primary">{t(["Add member","إضافة عضو"])}</button>
      {(errors.name||errors.email) && <p role="alert" className="w-full text-red-500">{t(["Enter a name and a valid email.","أدخل اسمًا وبريدًا صحيحًا."])}</p>}
    </form>
    <ul className="card divide-y divide-(--line) !py-0">{team.map(m=><li key={m.id} className="flex flex-wrap items-center gap-3 py-4"><div className="flex-1"><b><bdi>{tr(m.name)}</bdi></b><p className="text-sm text-(--mute)"><bdi>{m.email}</bdi></p></div>
      <select className="field" aria-label={t(["Role","الدور"])} value={m.role} onChange={e=>set({team:team.map(x=>x.id===m.id?{...x,role:e.target.value}:x)})}>{options}</select>
      <button className="btn text-red-500" disabled={team.length===1} onClick={async()=>{ if(await ask(t(["Remove this member?","إزالة هذا العضو؟"]))) set({team:team.filter(x=>x.id!==m.id)}); }}>{t(["Remove","إزالة"])}</button></li>)}</ul>
  </>;
}
