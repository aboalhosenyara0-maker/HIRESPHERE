"use client";
import { useState, type ReactElement } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { stageNames, stages, statuses, type L } from "@/lib/data";
import { appliedOn, sourceOf, sources, within } from "@/lib/metrics";
import { useStore } from "@/lib/store";
const colors = ["var(--accent)","var(--blue)","#2ab7a0","#e3a13b"];
export default function Analytics() {
  const { t, lang, jobs, candidates, interviews } = useStore(); const [days,setDays] = useState(90);
  const rtl = lang === "ar";
  const list = candidates.filter(c => within(appliedOn(c), days));
  const weeks = Array.from({length: Math.ceil(days/7)}, (_,i) => Math.ceil(days/7)-1-i).map(w => {
    const end = new Date(Date.now() - w*7*864e5);
    return { name: end.toLocaleDateString(rtl?"ar-AE":"en-GB",{day:"numeric",month:"short"}), value: list.filter(c => Math.floor((Date.now()-appliedOn(c).getTime())/(7*864e5)) === w).length };
  });
  const funnel = stages.slice(0,6).map((s,i) => ({ name: t(stageNames[s]), value: list.filter(c => c.stage!=="rejected" && stages.indexOf(c.stage) >= i).length }));
  const byJob = jobs.map(j => ({ name: t(j.title), value: list.filter(c=>c.jobId===j.id).length })).sort((a,b)=>b.value-a.value).slice(0,6);
  const bySource = sources.map(s => ({ name: t(s), value: list.filter(c=>sourceOf(c)===s).length }));
  const byStatus = Object.entries(statuses).map(([k,l]) => ({ name: t(l), value: interviews.filter(i => i.status===k && within(new Date(i.at), days)).length }));
  const byDept = [...new Map(jobs.map(j=>[j.dept[0],j.dept])).values()].map(d => ({ name: t(d), value: list.filter(c=>jobs.find(j=>j.id===c.jobId)?.dept[0]===d[0]).length }));
  const hired = list.filter(c=>c.stage==="hired").length;
  const tip = <Tooltip contentStyle={{background:"var(--card)",border:"1px solid var(--line)",color:"var(--ink)"}} itemStyle={{color:"var(--ink)"}}/>;
  const panel = (title: L, chart: ReactElement, empty: boolean, extra?: string) => <section className="card min-w-0"><h2 className="font-bold mb-3">{t(title)}</h2>
    {empty ? <p className="h-64 grid place-items-center text-(--mute)">{t(["No data in this period.","لا توجد بيانات في هذه الفترة."])}</p> : <div dir="ltr" className="h-64"><ResponsiveContainer>{chart}</ResponsiveContainer></div>}
    {extra && <p className="text-sm text-(--mute) mt-2">{extra}</p>}</section>;
  const bars = (data: {name:string;value:number}[]) => <BarChart data={data} layout="vertical"><CartesianGrid stroke="var(--line)" horizontal={false}/><XAxis type="number" allowDecimals={false} reversed={rtl} stroke="var(--mute)"/><YAxis type="category" dataKey="name" width={130} orientation={rtl?"right":"left"} stroke="var(--mute)" tick={{fontSize:12}}/>{tip}<Bar dataKey="value" name={t(["Count","العدد"])} fill="var(--accent)" radius={4}/></BarChart>;
  const none = (d: {value:number}[]) => d.every(x=>!x.value);
  return <>
    <div className="flex flex-wrap justify-between gap-3"><h1 className="text-3xl font-extrabold">{t(["Analytics and reports","التحليلات والتقارير"])}</h1>
      <select className="field" aria-label={t(["Date range","الفترة"])} value={days} onChange={e=>setDays(Number(e.target.value))}>{[30,60,90].map(d=><option key={d} value={d}>{t([`Last ${d} days`,`آخر ${d} يومًا`])}</option>)}</select></div>
    <p>{t(["Applications","الطلبات"])}: <b>{list.length}</b> | {t(["Hires","التعيينات"])}: <b>{hired}</b> | {t(["Hiring conversion","معدل التوظيف"])}: <b>{list.length ? Math.round(hired/list.length*100) : 0}%</b></p>
    <div className="grid lg:grid-cols-2 gap-4">
      {panel(["Applications over time","الطلبات عبر الزمن"], <LineChart data={weeks}><CartesianGrid stroke="var(--line)" vertical={false}/><XAxis dataKey="name" reversed={rtl} stroke="var(--mute)"/><YAxis allowDecimals={false} orientation={rtl?"right":"left"} stroke="var(--mute)"/>{tip}<Line dataKey="value" name={t(["Applications","الطلبات"])} stroke="var(--accent)" strokeWidth={3}/></LineChart>, none(weeks))}
      {panel(["Hiring funnel","قمع التوظيف"], bars(funnel), none(funnel), t(["Candidates currently at or beyond each stage; rejected excluded.","المرشحون حاليًا في كل مرحلة أو بعدها، دون المرفوضين."]))}
      {panel(["Top jobs by applications","أكثر الوظائف طلبًا"], bars(byJob), none(byJob))}
      {panel(["Candidate sources","مصادر المرشحين"], <PieChart><Pie data={bySource} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90}>{bySource.map((x,i)=><Cell key={x.name} fill={colors[i]}/>)}</Pie>{tip}</PieChart>, none(bySource), bySource.map(s=>`${s.name}: ${s.value}`).join(" | "))}
      {panel(["Interview statistics","إحصاءات المقابلات"], bars(byStatus), none(byStatus))}
      {panel(["Applications by department","الطلبات حسب القسم"], bars(byDept), none(byDept))}
    </div>
  </>;
}
