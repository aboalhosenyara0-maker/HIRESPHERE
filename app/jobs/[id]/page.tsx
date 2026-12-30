"use client";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { JobForm } from "@/components/job-form";
import { stageNames } from "@/lib/data";
import { useStore } from "@/lib/store";
export default function JobDetails() {
  const { id } = useParams<{ id: string }>(); const router = useRouter(); const { t, jobs, candidates } = useStore();
  const job = jobs.find(j => j.id === Number(id));
  if (!job) return <p>{t(["Job not found.","الوظيفة غير موجودة."])} <Link className="underline" href="/jobs">{t(["Back to jobs","العودة إلى الوظائف"])}</Link></p>;
  const applicants = candidates.filter(c => c.jobId===job.id);
  return <>
    <h1 className="text-3xl font-extrabold">{t(job.title)}</h1>
    <JobForm key={job.id} job={job} done={()=>router.push("/jobs")}/>
    <section className="card"><h2 className="font-bold mb-2">{t(["Applications","الطلبات"])}: {applicants.length}</h2>
      {applicants.map(c => <Link key={c.id} href={`/candidates/${c.id}`} className="flex justify-between py-2"><span>{t(c.name)}</span><span>{t(stageNames[c.stage])}</span></Link>)}</section>
  </>;
}
