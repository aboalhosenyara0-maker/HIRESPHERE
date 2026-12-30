import type { L } from "./data";
import { appliedOn, within } from "./metrics";
import { useStore } from "./store";
export function useNotifications() {
  const { candidates, interviews, alerts, read } = useStore();
  const name = (id: number): L => candidates.find(c=>c.id===id)?.name ?? ["Removed candidate","مرشح محذوف"];
  return [
    ...(alerts.applications ? candidates.filter(c=>within(appliedOn(c),14)).map(c=>({ id:`a${c.id}`, href:`/candidates/${c.id}`, text:[`New application from ${c.name[0]}`,`طلب جديد من ${c.name[1]}`] as L })) : []),
    ...(alerts.interviews ? interviews.filter(i=>i.status==="scheduled" && new Date(i.at)>new Date()).map(i=>({ id:`i${i.id}-${i.at}`, href:"/interviews", text:[`Upcoming interview with ${name(i.candidateId)[0]}`,`مقابلة قادمة مع ${name(i.candidateId)[1]}`] as L })) : []),
  ].map(n=>({ ...n, read: read.includes(n.id) }));
}
