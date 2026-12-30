"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MotionConfig, motion } from "framer-motion";
import { BriefcaseBusiness, KanbanSquare, LayoutDashboard, PanelLeft, Bell, Settings, UsersRound, UserRound, ChartColumn, CalendarDays, MessagesSquare, Moon, Sun, Users } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { Dropdown, Search, UIHost } from "./ui";
import { useNotifications } from "@/lib/notifications";
import { useStore } from "@/lib/store";
const nav = [["/dashboard",LayoutDashboard,["Overview","نظرة عامة"]],["/jobs",BriefcaseBusiness,["Jobs","الوظائف"]],["/candidates",Users,["Candidates","المرشحون"]],["/pipeline",KanbanSquare,["Pipeline","مسار التوظيف"]],["/interviews",MessagesSquare,["Interviews","المقابلات"]],["/calendar",CalendarDays,["Calendar","التقويم"]],["/analytics",ChartColumn,["Analytics","التحليلات"]],["/team",UsersRound,["Team","الفريق"]],["/notifications",Bell,["Notifications","الإشعارات"]],["/settings",Settings,["Settings","الإعدادات"]]] as const;
const publicPaths = ["/","/careers","/about","/contact","/login","/register"];
export function Shell({ children }: { children: ReactNode }) {
  const path = usePathname(); const router = useRouter(); const { t, tr, lang, dark, signedIn, set } = useStore();
  const open = publicPaths.includes(path) || path.startsWith("/careers/");
  useEffect(() => { if (!open && !signedIn) router.replace("/login"); }, [open, signedIn, router]);
  const page = <motion.main key={path} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:.2}} className="p-4 md:p-8 space-y-6">{children}</motion.main>;
  if (open) return <MotionConfig reducedMotion="user"><header className="flex flex-wrap items-center gap-4 p-4 border-b border-(--line)">
      <Link href="/" className="font-extrabold text-lg me-auto">HireSphere</Link>
      <Link href="/careers">{t(["Careers","الوظائف"])}</Link><Link href="/about">{t(["About","من نحن"])}</Link><Link href="/contact">{t(["Contact","تواصل معنا"])}</Link>
      <Link className="btn primary" href={signedIn?"/dashboard":"/login"}>{signedIn?t(["Dashboard","لوحة التحكم"]):t(["Sign in","تسجيل الدخول"])}</Link>
      <button className="btn" onClick={() => set({ lang: lang==="en"?"ar":"en" })}>{lang==="en"?"العربية":"English"}</button>
      <button className="btn" aria-label={t(["Toggle theme","تبديل المظهر"])} onClick={() => set({ dark: !dark })}>{dark?<Sun size={16}/>:<Moon size={16}/>}</button>
    </header><div className="max-w-5xl mx-auto">{page}</div></MotionConfig>;
  if (!signedIn) return null;
  return <MotionConfig reducedMotion="user"><Company>{page}</Company><UIHost/></MotionConfig>;
}
function Company({ children }: { children: ReactNode }) {
  const { t, tr, lang, dark, set } = useStore(); const path = usePathname();
  const notes = useNotifications(); const unread = notes.filter(n=>!n.read).length; const { profile, collapsed } = useStore();
  return <div className="min-h-screen md:flex">
    <aside className={`bg-[#10143a] text-white p-4 md:shrink-0 transition-[width] ${collapsed?"md:w-20":"md:w-60"} md:min-h-screen flex md:flex-col gap-2 overflow-x-auto`}>
      <button className="hidden md:block self-end p-2 cursor-pointer" aria-expanded={!collapsed} aria-label={t(["Toggle sidebar","طي الشريط الجانبي"])} onClick={()=>set({collapsed:!collapsed})}><PanelLeft size={18} className="rtl:-scale-x-100"/></button>
      <b className="text-lg md:mb-6 px-2 self-center md:self-start" hidden={collapsed}>HireSphere</b>
      {nav.map(([href,Icon,label]) => <Link key={href} href={href} className={`flex items-center gap-3 rounded-lg px-3 py-2 whitespace-nowrap ${(path===href||path.startsWith(href+"/"))?"bg-[#6946e0]":"text-white/70 hover:bg-white/10"}`}><Icon size={18} className="shrink-0"/><span className={collapsed?"md:sr-only":""}>{t([...label])}</span></Link>)}
    </aside>
    <div className="flex-1 min-w-0">
      <header className="flex flex-wrap justify-end gap-2 p-4 border-b border-(--line)">
        <Search/>
        <Dropdown name={t(["Notifications","الإشعارات"])} label={<><Bell size={16}/>{unread || null}</>}>{notes.slice(0,4).map(n=><Link key={n.id} href={n.href} className="block p-2 text-sm">{t(n.text)}</Link>)}<Link href="/notifications" className="block p-2 font-bold">{t(["View all","عرض الكل"])}</Link></Dropdown>
        <Dropdown name={profile.name} label={<UserRound size={16}/>}><p className="p-2 font-bold"><bdi>{tr(profile.name)}</bdi><span className="block text-sm font-normal text-(--mute)">{tr(profile.title)}</span></p><Link href="/profile" className="block p-2">{t(["Profile settings","إعدادات الملف"])}</Link><Link href="/settings" className="block p-2">{t(["Settings","الإعدادات"])}</Link><button className="block p-2 w-full text-start cursor-pointer" onClick={()=>set({signedIn:false})}>{t(["Sign out","تسجيل الخروج"])}</button></Dropdown>
        <button className="btn" onClick={() => set({ lang: lang==="en"?"ar":"en" })}>{lang==="en"?"العربية":"English"}</button>
        <button className="btn" aria-label={t(["Toggle theme","تبديل المظهر"])} onClick={() => set({ dark: !dark })}>{dark?<Sun size={16}/>:<Moon size={16}/>}</button>
      </header>
      {children}
    </div>
  </div>;
}
