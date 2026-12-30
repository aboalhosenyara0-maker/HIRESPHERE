"use client";
import { useRouter } from "next/navigation";
import { PublicForm } from "@/components/public-form";
import { useStore } from "@/lib/store";
export default function Page() {
  const { t, profile, set } = useStore(); const router = useRouter();
  return <><h1 className="text-3xl font-extrabold">{t(["Sign in","تسجيل الدخول"])}</h1>
    <p className="text-(--mute)">{t(["Demo only. This is not real security and your password is not saved.","للعرض التجريبي فقط. لا يوفر حماية حقيقية ولا تُحفظ كلمة المرور."])}</p>
    <PublicForm fields={["email","password"]} action={["Sign in","تسجيل الدخول"]} onValid={v=>{ set({ signedIn: true, profile: { ...profile, email: v.email, name: v.name ?? profile.name } }); router.push("/dashboard"); }}/></>;
}
