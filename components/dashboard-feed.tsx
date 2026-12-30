"use client";
import Link from "next/link";
import { stageNames, type L } from "@/lib/data";
import { appliedOn } from "@/lib/metrics";
import { useStore } from "@/lib/store";
export function DashboardFeed() {
  const { t, lang, candidates, interviews, jobs } = useStore();
  const fmt = (d: Date) => d.toLocaleDateString(lang==="ar"?"ar-AE":"en-GB",{day:"numeric",month:"short"});
  const name = (id: number): L => candidates.find(c=>c.id===id)?.name ?? ["Removed candidate","مرشح محذوف"];
  const recent = [...candidates].sort((a,b)=>+appliedOn(b)-+appliedOn(a)).slice(0,5);
  const upcoming = interviews.filter(i=>i.status==="scheduled" && new Date(i.at)>new Date()).sort((a,b)=>a.at.localeCompare(b.at)).slice(0,5);
  const activity = [
    ...candidates.map(c=>({ key:`c${c.id}`, when: appliedOn(c), text: `${t(c.name)} ${t(["applied","قدّم طلبًا"])}` })),
    ...interviews.filter(i=>i.status==="completed").map(i=>({ key:`i${i.id}`, when: new Date(i.at), text: `${t(["Interview completed:","اكتملت المقابلة:"])} ${t(name(i.candidateId))}` })),
  ].sort((a,b)=>+b.when-+a.when).slice(0,6);
  const actions: [string,L][] = [["/jobs",["Add a job","إضافة وظيفة"]],["/candidates",["Add a candidate","إضافة مرشح"]],["/interviews",["Schedule an interview","جدولة مقابلة"]],["/analytics",["View reports","عرض التقارير"]]];
  return <>
    <nav className="flex flex-wrap gap-2" aria-label={t(["Quick actions","إجراءات سريعة"])}>{actions.map(([h,l],i)=><Link key={h} href={h} className={`btn ${i?"":"primary"}`}>{t(l)}</Link>)}</nav>
    <div className="grid lg:grid-cols-3 gap-4">
      <section className="card"><h2 className="font-bold mb-2">{t(["Recent applications","أحدث الطلبات"])}</h2>{recent.map(c=><Link key={c.id} href={`/candidates/${c.id}`} className="block py-2"><b>{t(c.name)}</b><span className="block text-sm text-(--mute)">{t(jobs.find(j=>j.id===c.jobId)?.title ?? ["No job","بلا وظيفة"])} | {t(stageNames[c.stage])}</span></Link>)}</section>
      <section className="card"><h2 className="font-bold mb-2">{t(["Upcoming interviews","المقابلات القادمة"])}</h2>{upcoming.map(i=><Link key={i.id} href="/interviews" className="block py-2"><b>{t(name(i.candidateId))}</b><span className="block text-sm text-(--mute)">{fmt(new Date(i.at))} {i.at.slice(11,16)}</span></Link>)}{!upcoming.length && <p className="text-(--mute)">{t(["Nothing scheduled yet.","لا توجد مقابلات مجدولة."])}</p>}</section>
      <section className="card"><h2 className="font-bold mb-2">{t(["Recent activity","النشاط الأخير"])}</h2><ol className="border-s border-(--line) ps-3">{activity.map(a=><li key={a.key} className="py-2 text-sm">{a.text}<span className="block text-(--mute)">{fmt(a.when)}</span></li>)}</ol></section>
    </div>
  </>;
}
