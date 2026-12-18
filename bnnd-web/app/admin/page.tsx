"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { Activity, BookOpen, CalendarDays, ContactRound, KeyRound, LoaderCircle, LogOut, Plus, ShieldCheck, Trash2 } from "lucide-react";

type Admin = { id: string; name: string; role: string };
type ContentItem = { id: string; title?: string; name?: string; description?: string; category?: string; status?: string; date?: string; location?: string; subject?: string; phone?: string; email?: string; address?: string; externalUrl?: string; createdBy?: string };
const storageKey = "bnnd_admin_session";
const collections = [
  { id: "activities", label: "المبادرات", icon: Activity, fields: ["title", "category", "status", "description", "location", "externalUrl"] },
  { id: "events", label: "الفعاليات", icon: CalendarDays, fields: ["title", "date", "status", "description", "location", "externalUrl"] },
  { id: "lessons", label: "الدروس", icon: BookOpen, fields: ["title", "subject", "description", "externalUrl"] },
  { id: "directory", label: "الدليل", icon: ContactRound, fields: ["name", "category", "phone", "email", "address", "description", "externalUrl"] },
] as const;
const labels: Record<string, string> = { title: "العنوان", name: "الاسم", category: "التصنيف", status: "الحالة", description: "الوصف", location: "الموقع", date: "التاريخ", subject: "المادة", phone: "رقم الهاتف", email: "البريد الإلكتروني", address: "العنوان", externalUrl: "رابط خارجي" };

export default function AdminPage() {
  const [ready, setReady] = useState(false);
  const [token, setToken] = useState("");
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [code, setCode] = useState("");
  const [activeCollection, setActiveCollection] = useState("activities");
  const [items, setItems] = useState<ContentItem[]>([]);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(storageKey);
      if (stored) {
        const session = JSON.parse(stored) as { token?: string; admin?: Admin };
        if (session.token && session.admin?.name) { setToken(session.token); setAdmin(session.admin); }
      }
    } catch { sessionStorage.removeItem(storageKey); }
    setReady(true);
  }, []);

  const loadItems = useCallback(async (sessionToken: string, collectionName: string) => {
    setLoading(true); setError("");
    try {
      const response = await fetch(`/api/admin/content?collection=${encodeURIComponent(collectionName)}`, { headers: { Authorization: `Bearer ${sessionToken}` }, cache: "no-store" });
      const result = await response.json();
      if (response.status === 401) { sessionStorage.removeItem(storageKey); setToken(""); setAdmin(null); throw new Error(result.error); }
      if (!response.ok) throw new Error(result.error || "تعذر تحميل المحتوى.");
      setItems(result.items as ContentItem[]);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "تعذر تحميل المحتوى."); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { if (token) void loadItems(token, activeCollection); }, [token, activeCollection, loadItems]);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    try {
      const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "رمز الدخول غير صحيح.");
      sessionStorage.setItem(storageKey, JSON.stringify({ token: result.token, admin: result.admin }));
      setToken(result.token); setAdmin(result.admin); setCode("");
    } catch (cause) { setError(cause instanceof Error ? cause.message : "تعذر تسجيل الدخول."); }
    finally { setBusy(false); }
  }

  function logout() {
    sessionStorage.removeItem(storageKey); setToken(""); setAdmin(null); setItems([]); setError(""); setNotice("");
  }

  async function addContent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!token) return;
    setBusy(true); setError(""); setNotice("");
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const content = Object.fromEntries(form.entries());
    try {
      const response = await fetch("/api/admin/content", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify({ collection: activeCollection, content }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "تعذر حفظ المحتوى.");
      formElement.reset(); setNotice("تمت إضافة المحتوى بنجاح.");
      await loadItems(token, activeCollection);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "تعذر حفظ المحتوى."); }
    finally { setBusy(false); }
  }

  async function deleteContent(id: string) {
    if (!token || !window.confirm("هل تريد حذف هذا المحتوى؟")) return;
    setBusy(true); setError(""); setNotice("");
    try {
      const response = await fetch(`/api/admin/content/${encodeURIComponent(id)}?collection=${encodeURIComponent(activeCollection)}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "تعذر حذف المحتوى.");
      setNotice("تم حذف المحتوى."); await loadItems(token, activeCollection);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "تعذر حذف المحتوى."); }
    finally { setBusy(false); }
  }

  if (!ready) return <main className="admin-shell"><div className="admin-loading"><LoaderCircle className="spin"/> جارٍ التحقق من الجلسة…</div></main>;
  if (!admin) return <main className="admin-shell"><section className="admin-login"><span className="admin-brand-icon"><ShieldCheck size={27}/></span><p className="section-kicker">منطقة إدارية محمية</p><h1>لوحة إدارة الجمعية</h1><p className="admin-intro">أدخل رمز الدخول المخصص لأحد مسؤولي الجمعية.</p><form onSubmit={login}><label htmlFor="admin-code">رمز الدخول</label><div className="admin-code-wrap"><KeyRound size={17}/><input id="admin-code" type="password" autoComplete="current-password" value={code} onChange={event=>setCode(event.target.value)} required maxLength={256} placeholder="أدخل رمزك"/></div><button className="primary-button" disabled={busy}>{busy?<LoaderCircle className="spin" size={17}/>:"تسجيل الدخول"}</button>{error&&<p className="admin-error">{error}</p>}</form><small className="admin-private-note">لا تُحفظ بيانات الدخول أو أحداث تسجيل الدخول في قاعدة البيانات.</small></section></main>;

  const selected = collections.find((item)=>item.id===activeCollection) || collections[0];
  return <main className="admin-shell"><div className="container admin-container"><header className="admin-header"><div><span className="section-kicker"><ShieldCheck size={15}/> إدارة المحتوى</span><h1>مرحبًا، {admin.name}</h1><p>{admin.role} · تُحفظ تغييرات المحتوى في قاعدة بيانات الجمعية.</p></div><button className="secondary-button" onClick={logout}><LogOut size={16}/> تسجيل الخروج</button></header>
    <div className="admin-tabs">{collections.map(({id,label,icon:Icon})=><button key={id} className={activeCollection===id?"admin-tab active":"admin-tab"} onClick={()=>{setActiveCollection(id);setNotice("");setError("");}}><Icon size={17}/>{label}</button>)}</div>
    <div className="admin-workspace"><section className="admin-list-panel"><div className="admin-panel-heading"><div><h2>{selected.label}</h2><p>المحتوى الموجود في قاعدة البيانات</p></div><span className="admin-count">{items.length} عنصر</span></div>
      {loading?<div className="admin-loading"><LoaderCircle className="spin"/> جارٍ تحميل المحتوى…</div>:error&&!items.length?<div className="admin-inline-error">{error}</div>:items.length?<div className="admin-content-list">{items.map((item)=><article className="admin-content-item" key={item.id}><div><h3>{item.title||item.name||"محتوى بلا عنوان"}</h3><p>{[item.category,item.status,item.date,item.location,item.subject].filter(Boolean).join(" · ")||item.description||"لا يوجد وصف إضافي"}</p><small>أضيف بواسطة: {item.createdBy||"غير محدد"}</small></div><button className="delete-button" title="حذف" aria-label={`حذف ${item.title||item.name||"المحتوى"}`} disabled={busy} onClick={()=>void deleteContent(item.id)}><Trash2 size={16}/></button></article>)}</div>:<div className="admin-empty">لا يوجد محتوى في هذا القسم بعد.</div>}
    </section><section className="admin-form-panel"><h2><Plus size={19}/> إضافة إلى {selected.label}</h2><p>تُسجل هوية المسؤول على عنصر المحتوى نفسه فقط.</p><form onSubmit={addContent}>{selected.fields.map((field)=>field==="description"?<label key={field}>{labels[field]}<textarea name={field} rows={4} maxLength={3000} placeholder="اكتب وصفًا مختصرًا"/></label>:<label key={field}>{labels[field]}{["title","name"].includes(field)&&<span className="required-mark"> *</span>}<input name={field} required={["title","name"].includes(field)} maxLength={field==="externalUrl"?1000:300} type={field==="email"?"email":"text"} placeholder={field==="externalUrl"?"https://…":labels[field]}/></label>)}<button className="primary-button" type="submit" disabled={busy}>{busy?<LoaderCircle className="spin" size={17}/>:"حفظ المحتوى"}</button></form>{notice&&<p className="form-feedback success">{notice}</p>}{error&&<p className="form-feedback error">{error}</p>}</section></div>
  </div></main>;
}
