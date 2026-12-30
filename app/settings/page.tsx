"use client";
import { ask } from "@/components/ui";
import { useStore } from "@/lib/store";
export default function SettingsPage() {
  const { t, company, alerts, lang, dark, set } = useStore();
  return <>
    <h1 className="text-3xl font-extrabold">{t(["Settings","الإعدادات"])}</h1>
    <section className="card grid gap-4 max-w-xl">
      <p className="text-sm text-(--mute)">{t(["Changes save automatically on this device.","تُحفظ التغييرات تلقائيًا على هذا الجهاز."])}</p>
      <label className="grid gap-1">{t(["Company name","اسم الشركة"])}<input className="field" value={company} onChange={e=>set({company:e.target.value})}/></label>
      <label className="grid gap-1">{t(["Language","اللغة"])}<select className="field" value={lang} onChange={e=>set({lang:e.target.value as "en"|"ar"})}><option value="en">English</option><option value="ar">العربية</option></select></label>
      <label className="flex gap-2"><input type="checkbox" checked={dark} onChange={e=>set({dark:e.target.checked})}/>{t(["Dark theme","المظهر الداكن"])}</label>
      <label className="flex gap-2"><input type="checkbox" checked={alerts.applications} onChange={e=>set({alerts:{...alerts,applications:e.target.checked}})}/>{t(["Application notifications","إشعارات الطلبات"])}</label>
      <label className="flex gap-2"><input type="checkbox" checked={alerts.interviews} onChange={e=>set({alerts:{...alerts,interviews:e.target.checked}})}/>{t(["Interview notifications","إشعارات المقابلات"])}</label>
      <button className="btn text-red-500 justify-self-start" onClick={async()=>{ if(await ask(t(["Erase all your changes and restore demo data?","مسح كل تغييراتك واستعادة البيانات التجريبية؟"]))) { localStorage.removeItem("hiresphere"); location.reload(); } }}>{t(["Reset demo data","إعادة ضبط البيانات"])}</button>
    </section>
  </>;
}
