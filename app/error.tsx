"use client";
import { useStore } from "@/lib/store";
export default function Error({ reset }: { reset: () => void }) {
  const { t } = useStore();
  return <div role="alert" className="card"><p>{t(["This page could not load.","تعذر تحميل هذه الصفحة."])}</p><button className="btn mt-3" onClick={reset}>{t(["Try again","حاول مرة أخرى"])}</button></div>;
}
