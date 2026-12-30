import type { Candidate, L } from "./data";
export const sources: L[] = [["LinkedIn","لينكدإن"],["Careers page","صفحة الوظائف"],["Referral","ترشيح"],["Job boards","مواقع التوظيف"]];
export const sourceOf = (c: Candidate) => sources[c.id > 1e12 ? 1 : [0,0,1,2,0,3,1,2][c.id % 8]];
export const appliedOn = (c: Candidate) => { if (c.id > 1e12) return new Date(c.id); const d = new Date(); d.setDate(d.getDate() - ((c.id * 13) % 90)); return d; };
export const within = (date: Date, days: number) => Date.now() - date.getTime() <= days * 864e5;
