"use client";
import Link from "next/link";
import { useNotifications } from "@/lib/notifications";
import { useStore } from "@/lib/store";
export default function Notifications() {
  const { t, read, set } = useStore(); const items = useNotifications();
  return <>
    <div className="flex justify-between gap-3"><h1 className="text-3xl font-extrabold">{t(["Notifications","الإشعارات"])}</h1><button className="btn" onClick={()=>set({read:[...new Set([...read,...items.map(n=>n.id)])]})}>{t(["Mark all as read","تحديد الكل كمقروء"])}</button></div>
    <ul className="card divide-y divide-(--line) !py-0">{items.map(n=><li key={n.id}><Link href={n.href} onClick={()=>set({read:[...new Set([...read,n.id])]})} className={`block py-4 ${n.read?"text-(--mute)":"font-bold"}`}>{t(n.text)}</Link></li>)}
      {!items.length && <li className="py-8 text-center">{t(["No notifications.","لا توجد إشعارات."])}</li>}</ul>
  </>;
}
