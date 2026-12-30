"use client";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/lib/store";
export default function Calendar() {
  const { t, lang, interviews, candidates } = useStore(); const [offset,setOffset] = useState(0);
  const now = new Date(); const month = new Date(now.getFullYear(), now.getMonth()+offset, 1);
  const locale = lang==="ar"?"ar-AE":"en-GB";
  const key = `${month.getFullYear()}-${String(month.getMonth()+1).padStart(2,"0")}`;
  const days = new Date(month.getFullYear(), month.getMonth()+1, 0).getDate();
  return <>
    <h1 className="text-3xl font-extrabold">{month.toLocaleDateString(locale,{month:"long",year:"numeric"})}</h1>
    <div className="flex gap-2"><button className="btn" onClick={()=>setOffset(offset-1)}>{t(["Previous month","الشهر السابق"])}</button><button className="btn" onClick={()=>setOffset(offset+1)}>{t(["Next month","الشهر التالي"])}</button></div>
    <div className="grid grid-cols-1 sm:grid-cols-7 gap-2">
      {Array.from({length:7},(_,i)=><b key={i} className="hidden sm:block text-sm">{new Date(2026,0,4+i).toLocaleDateString(locale,{weekday:"short"})}</b>)}
      {Array.from({length:month.getDay()},(_,i)=><span key={`b${i}`} className="hidden sm:block"/>)}
      {Array.from({length:days},(_,i)=>{ const date = `${key}-${String(i+1).padStart(2,"0")}`;
        return <div key={date} className="card !p-2 min-h-20 min-w-0"><span className="text-sm text-(--mute)">{i+1}</span>
          {interviews.filter(v=>v.at.startsWith(date) && v.status!=="cancelled").map(v=><Link key={v.id} href="/interviews" className="block truncate rounded bg-(--accent) text-white text-xs p-1 mt-1">{v.at.slice(11,16)} {t(candidates.find(c=>c.id===v.candidateId)?.name ?? ["",""])}</Link>)}</div>; })}
    </div>
  </>;
}
