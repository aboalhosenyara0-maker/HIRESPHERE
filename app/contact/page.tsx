"use client";
import { useState } from "react";
import { PublicForm } from "@/components/public-form";
import { useStore } from "@/lib/store";
export default function Contact() {
  const { t } = useStore(); const [done,setDone] = useState(false);
  return <><h1 className="text-3xl font-extrabold">{t(["Contact us","تواصل معنا"])}</h1>
    <PublicForm fields={["name","email","message"]} action={["Send message","إرسال الرسالة"]} onValid={()=>setDone(true)}/>
    <p role="status">{done && t(["Thanks. This is a demo, so no message was actually sent.","شكرًا. هذا عرض تجريبي، لذا لم تُرسل أي رسالة فعليًا."])}</p></>;
}
