"use client";
import { useStore } from "@/lib/store";
export default function About() {
  const { t } = useStore();
  return <><h1 className="text-3xl font-extrabold">{t(["About HireSphere","عن HireSphere"])}</h1>
    <p className="max-w-2xl text-lg">{t(["HireSphere is a demo recruitment platform. It shows how one workspace can carry a hiring team from publishing a job to making an offer.","‏HireSphere منصة توظيف تجريبية توضح كيف تقود مساحة عمل واحدة فريق التوظيف من نشر الوظيفة إلى تقديم العرض."])}</p>
    <dl className="grid sm:grid-cols-3 gap-6">{([[["Clear stages","مراحل واضحة"],["Everyone sees where each candidate stands.","يعرف الجميع موقع كل مرشح."]],[["Shared feedback","ملاحظات مشتركة"],["Interview ratings stay with the interview.","تبقى التقييمات مع المقابلة."]],[["Two languages","لغتان"],["Work in English or Arabic.","اعمل بالعربية أو الإنجليزية."]]] as const).map(([h,p])=><div key={h[0]}><dt className="font-bold">{t([...h])}</dt><dd className="text-(--mute)">{t([...p])}</dd></div>)}</dl></>;
}
