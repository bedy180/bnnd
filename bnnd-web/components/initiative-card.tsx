import { BookOpen, Droplets, Leaf, MapPin, Users, type LucideIcon } from "lucide-react";
import type { CommunityItem } from "@/lib/community";

const icons: Record<string, LucideIcon> = { البيئة: Leaf, التنمية: Droplets, التعليم: BookOpen };
const tones: Record<string, string> = { البيئة: "art-green", التنمية: "art-blue", التعليم: "art-amber" };

export function InitiativeCard({ item }: { item: CommunityItem }) {
  const Icon = icons[item.category || ""] || Leaf;
  const tone = tones[item.category || ""] || "art-green";
  return <article className="initiative-card"><div className={`card-art ${tone}`}><div className="art-shape"/><span className="art-symbol"><Icon size={22}/></span><span className="card-tag">{item.category || "مبادرة مجتمعية"}</span></div><div className="card-body"><h3>{item.title}</h3><p>{item.description || "نعمل معًا من أجل مجتمع أكثر تعاونًا وازدهارًا."}</p><div className="card-meta">{item.place&&<span><MapPin size={13}/>{item.place}</span>}{item.people&&<span><Users size={13}/>{item.people}</span>}{item.status&&<span>{item.status}</span>}{item.externalUrl&&<a href={item.externalUrl} target="_blank" rel="noreferrer">التفاصيل</a>}</div></div></article>;
}
