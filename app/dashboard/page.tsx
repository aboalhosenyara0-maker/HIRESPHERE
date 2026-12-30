"use client";
import { stageNames, stages, type L } from "@/lib/data";
import { DashboardFeed } from "@/components/dashboard-feed";
import { useStore } from "@/lib/store";
export default function Overview() {
  const { t, jobs, candidates } = useStore();
  const count = (s: string) => candidates.filter(c => c.stage === s).length;
  const stats: [L, number][] = [[["Active jobs","الوظائف النشطة"],jobs.filter(j=>j.open).length],[["Candidates","المرشحون"],candidates.length],[["New applications","طلبات جديدة"],count("applied")],[["In interview","في مرحلة المقابلة"],count("interview")]];
  return <>
    <h1 className="text-3xl font-extrabold">{t(["Your hiring at a glance","التوظيف في لمحة"])}</h1>
    <dl className="card grid grid-cols-2 lg:grid-cols-4 gap-4">{stats.map(([l,n]) => <div key={l[0]}><dt className="text-(--mute)">{t(l)}</dt><dd className="text-4xl font-extrabold">{n}</dd></div>)}</dl>
    <section className="card"><h2 className="font-bold mb-4">{t(["Candidates by stage","المرشحون حسب المرحلة"])}</h2>
      {stages.map(s => <div key={s} className="grid grid-cols-[9rem_1fr_2rem] items-center gap-3 py-1.5 text-sm"><span>{t(stageNames[s])}</span><span className="h-3 rounded-full bg-(--line)"><span className="block h-full rounded-full bg-linear-to-r from-(--accent) to-(--blue) transition-all" style={{width:`${candidates.length ? count(s)/candidates.length*100 : 0}%`}}/></span><b>{count(s)}</b></div>)}
    </section>
    <DashboardFeed/>
  </>;
}
