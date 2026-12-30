"use client";
import Link from "next/link";
import { stageNames, stages } from "@/lib/data";
import { useStore } from "@/lib/store";
export default function Home() {
  const { t } = useStore();
  return <>
    <section className="py-10 max-w-2xl"><h1 className="text-4xl sm:text-6xl font-extrabold leading-tight">{t(["Every candidate, from first application to first day","كل مرشح، من أول طلب حتى أول يوم عمل"])}</h1>
      <p className="my-6 text-lg text-(--mute)">{t(["HireSphere keeps your jobs, candidates and interviews in one place so your team can decide faster.","يجمع HireSphere وظائفك ومرشحيك ومقابلاتك في مكان واحد ليتخذ فريقك قراره أسرع."])}</p>
      <div className="flex gap-3"><Link className="btn primary" href="/register">{t(["Create a demo account","أنشئ حسابًا تجريبيًا"])}</Link><Link className="btn" href="/careers">{t(["See open jobs","تصفح الوظائف"])}</Link></div></section>
    <ol className="flex flex-wrap rounded-2xl overflow-hidden bg-[#10143a] text-white" aria-label={t(["Hiring stages","مراحل التوظيف"])}>{stages.slice(0,6).map((s,i)=><li key={s} className="flex-1 min-w-32 p-5" style={{background:`rgba(105,70,224,${i*0.18})`}}>{t(stageNames[s])}</li>)}</ol>
  </>;
}
