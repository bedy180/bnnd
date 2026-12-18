"use client";

import { useEffect, useMemo, useState } from "react";
import { collection, getDocs, limit, query, where } from "firebase/firestore";
import { AlertCircle, Leaf, LoaderCircle, Search } from "lucide-react";
import { db } from "@/lib/firebase";
import type { CommunityItem } from "@/lib/community";
import { InitiativeCard } from "@/components/initiative-card";

const filters = ["الكل", "التعليم", "التنمية", "البيئة", "جاري", "منجز"];
const categories = new Set(["التعليم", "التنمية", "البيئة"]);

function normalizeStatus(value: unknown) {
  if (value === "completed" || value === "منجز" || value === "مكتمل") return "منجز";
  if (value === "ongoing" || value === "جاري" || value === "قيد التنفيذ") return "جاري";
  return typeof value === "string" ? value : "جاري";
}

export default function InitiativesPage() {
  const [items, setItems] = useState<CommunityItem[]>([]);
  const [active, setActive] = useState("الكل");
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    async function load() {
      try {
        const publishedItems = (name: string) => query(collection(db, name), where("published", "==", true), limit(50));
        let snapshot = await getDocs(publishedItems("initiatives"));
        if (snapshot.empty) snapshot = await getDocs(publishedItems("activities"));
        const result = snapshot.docs.flatMap((doc): CommunityItem[] => {
          const data = doc.data();
          if (typeof data.title !== "string") return [];
          const status = normalizeStatus(data.status);
          return [{ id: doc.id, kind: "initiative", title: data.title,
            description: typeof data.description === "string" ? data.description : undefined,
            category: typeof data.category === "string" && categories.has(data.category) ? data.category : "التنمية",
            place: typeof data.place === "string" ? data.place : undefined,
            people: typeof data.people === "string" ? data.people : undefined,
            status, externalUrl: typeof data.externalUrl === "string" ? data.externalUrl : undefined,
          }];
        });
        if (live) setItems(result);
      } catch { if (live) setFailed(true); }
      finally { if (live) setLoading(false); }
    }
    void load();
    return () => { live = false; };
  }, []);

  const visible = useMemo(() => items.filter((item) => active === "الكل" || item.category === active || item.status === active), [items, active]);
  return <main className="inner-page"><section className="page-hero compact"><div className="container"><span className="section-kicker"><Leaf size={15}/> أثرنا على الأرض</span><h1>مبادراتنا</h1><p>أفكار مجتمعية تتحول إلى خطوات عملية في التعليم والتنمية والبيئة.</p></div></section><section className="section"><div className="container"><div className="filter-bar" role="tablist" aria-label="تصفية المبادرات">{filters.map((filter)=><button key={filter} role="tab" aria-selected={active===filter} className={active===filter?"filter-chip selected":"filter-chip"} onClick={()=>setActive(filter)}>{filter}</button>)}</div>
    {loading?<div className="loading-state"><LoaderCircle className="spin" size={27}/><p>جارٍ تحميل المبادرات…</p></div>:failed?<div className="empty-state"><AlertCircle size={27}/><h2>تعذر تحميل المبادرات</h2><p>تحقق من اتصال الإنترنت ثم حاول مرة أخرى.</p><button className="secondary-button" onClick={()=>window.location.reload()}>إعادة المحاولة</button></div>:visible.length?<div className="cards-grid">{visible.map(item=><InitiativeCard key={item.id} item={item}/>)}</div>:<div className="empty-state"><Search size={27}/><h2>{items.length?"لا توجد مبادرات ضمن هذا التصنيف":"لا توجد مبادرات منشورة حاليًا"}</h2><p>{items.length?"اختر تصنيفًا آخر للاطلاع على بقية المبادرات.":"نعمل على إعداد مبادرات جديدة، نرحب بزيارتكم قريبًا."}</p></div>}</div></section></main>;
}
