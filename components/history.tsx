"use client";
import { details, kinds, stageNames, statuses, type Candidate } from "@/lib/data";
import { appliedOn } from "@/lib/metrics";
import { useStore } from "@/lib/store";
export function History({ c }: { c: Candidate }) {
  const { t, tr, lang, jobs, interviews } = useStore(); const d = details(c);
  const fmt = (v: number|string|Date) => new Date(v).toLocaleDateString(lang==="ar"?"ar-AE":"en-GB",{dateStyle:"medium"});
  const job = t(jobs.find(j=>j.id===c.jobId)?.title ?? ["No job","بلا وظيفة"]);
  const mine = interviews.filter(i=>i.candidateId===c.id);
  return <div className="grid lg:grid-cols-2 gap-4">
    <section className="card"><h2 className="font-bold mb-2">{t(["Application history","سجل الطلب"])}</h2><ol className="border-s border-(--line) ps-3">
      <li className="py-1">{t(["Applied for","تقدم إلى"])} {job}، {fmt(appliedOn(c))}</li>
      {c.history?.map(h=><li key={h.at} className="py-1">{t(["Moved to","انتقل إلى"])} {t(stageNames[h.stage])}، {fmt(h.at)}</li>)}
      <li className="py-1 font-bold">{t(["Current stage","المرحلة الحالية"])}: {t(stageNames[c.stage])}</li></ol></section>
    <section className="card"><h2 className="font-bold mb-2">{t(["Interview history","سجل المقابلات"])}</h2>{mine.map(i=><p key={i.id} className="py-1">{fmt(i.at)} | {t(kinds[i.kind])} | {t(statuses[i.status])}{i.rating ? ` | ${i.rating}/5` : ""}</p>)}{!mine.length && <p className="text-(--mute)">{t(["No interviews yet.","لا توجد مقابلات بعد."])}</p>}</section>
    <details className="lg:col-span-2 card"><summary className="font-bold cursor-pointer">{t(["Preview resume","معاينة السيرة الذاتية"])}</summary>
      <article className="mx-auto mt-4 max-w-xl bg-white text-slate-900 p-8 shadow-xl"><h3 className="text-2xl font-extrabold">{t(c.name)}</h3><p dir="ltr">{d.email}</p>
        {([[["Profile","نبذة"],t([`${d.years} years of experience, applying for this role.`,`خبرة ${d.years} سنوات، متقدم لهذه الوظيفة.`])+` (${job})`],[["Skills","المهارات"],d.skills],[["Education","التعليم"],d.education]] as const).map(([h,v])=><section key={h[0]} className="mt-4"><h4 className="font-bold border-b">{t([...h])}</h4><p dir="auto">{tr(v)}</p></section>)}</article></details>
  </div>;
}
