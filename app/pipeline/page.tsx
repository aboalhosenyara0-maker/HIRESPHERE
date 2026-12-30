"use client";
import { motion } from "framer-motion";
import { stageNames, stages, type Stage } from "@/lib/data";
import { useStore } from "@/lib/store";
export default function Pipeline() {
  const { t, jobs, candidates, set } = useStore();
  const move = (id: number, stage: Stage) => set({ candidates: candidates.map(c => c.id===id ? { ...c, stage } : c) });
  return <>
    <h1 className="text-3xl font-extrabold">{t(["Recruitment pipeline","مسار التوظيف"])}</h1>
    <div className="flex gap-4 overflow-x-auto pb-4">
      {stages.map(s => <section key={s} className="w-64 shrink-0 rounded-xl bg-(--line)/40 p-3 min-h-96" onDragOver={e=>e.preventDefault()} onDrop={e=>{const id=Number(e.dataTransfer.getData("id")); if(id) move(id,s);}}>
        <h2 className="font-bold mb-3 flex justify-between">{t(stageNames[s])}<span>{candidates.filter(c=>c.stage===s).length}</span></h2>
        {candidates.filter(c=>c.stage===s).map(c => <motion.div layout layoutId={`p${c.id}`} key={c.id}><article draggable onDragStart={e=>e.dataTransfer.setData("id",String(c.id))} className="card !p-3 mb-2 cursor-grab">
          <b>{t(c.name)}</b><p className="text-sm text-(--mute) mb-2">{t(jobs.find(j=>j.id===c.jobId)?.title ?? ["",""])}</p>
          <select aria-label={t(["Move to stage","نقل إلى مرحلة"])} className="field w-full text-sm" value={c.stage} onChange={e=>move(c.id,e.target.value as Stage)}>{stages.map(x=><option key={x} value={x}>{t(stageNames[x])}</option>)}</select>
        </article></motion.div>)}
      </section>)}
    </div>
  </>;
}
