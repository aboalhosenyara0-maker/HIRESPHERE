"use client";
import Link from "next/link";
import { useStore } from "@/lib/store";
export default function NotFound() {
  const { t } = useStore();
  return <p>{t(["Page not found.","الصفحة غير موجودة."])} <Link className="underline" href="/">{t(["Go home","العودة للرئيسية"])}</Link></p>;
}
