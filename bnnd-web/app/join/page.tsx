"use client";

import { FormEvent, useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { CheckCircle2, HeartHandshake, Users } from "lucide-react";
import { db } from "@/lib/firebase";

export default function JoinPage() {
  const [status, setStatus] = useState<"idle"|"sending"|"sent"|"error">("idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setStatus("sending");
    const form = new FormData(event.currentTarget);
    try {
      await addDoc(collection(db, "requests"), {
        kind: "membership", name: String(form.get("name")).trim(), phone: String(form.get("phone")).trim(),
        email: String(form.get("email")).trim(), interests: String(form.get("interests")).trim(),
        experience: String(form.get("experience")).trim(), status: "new", createdAt: serverTimestamp(),
      });
      event.currentTarget.reset(); setStatus("sent");
    } catch { setStatus("error"); }
  }
  return <main className="inner-page"><section className="page-hero compact"><div className="container"><span className="section-kicker"><HeartHandshake size={15}/> مكانك بيننا</span><h1>انضم إلى فريقنا</h1><p>وقتك ومهاراتك قادران على صنع أثر حقيقي. ابدأ معنا بخطوة بسيطة.</p></div></section><section className="section"><div className="container join-layout"><div className="join-benefits"><h2>كل مساهمة تصنع فرقًا</h2><p>نرحب بكل من يرغب بالمشاركة، سواء كانت لديه خبرة طويلة أو رغبة في التعلم والتجربة.</p><div className="benefit-item"><span><Users size={20}/></span><div><b>مجتمع يرحب بك</b><small>تعرّف على متطوعين يشاركونك الاهتمام بخدمة ابنينعدي.</small></div></div><div className="benefit-item"><span><HeartHandshake size={20}/></span><div><b>مساحة لمهاراتك</b><small>شارك في التعليم، البيئة، التنظيم، الإعلام أو أي مجال تحبه.</small></div></div><div className="join-note">بعد إرسال الطلب، سيتواصل معك فريق الجمعية للتعريف بالخطوات والفرص المتاحة.</div></div><form className="form-card" onSubmit={submit}><h2>طلب تطوّع أو عضوية</h2><p>أخبرنا قليلًا عنك وعن المجالات التي تهمك.</p><label>الاسم الكامل<input required name="name" autoComplete="name" maxLength={100} placeholder="اكتب اسمك"/></label><div className="form-row"><label>رقم الهاتف<input required name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder="رقم للتواصل"/></label><label>البريد الإلكتروني<input required name="email" type="email" autoComplete="email" maxLength={150} placeholder="name@example.com"/></label></div><label>مجالات اهتمامك<input required name="interests" maxLength={300} placeholder="مثل: التعليم، البيئة، تنظيم الفعاليات"/></label><label>خبرات أو ملاحظات <span className="optional">(اختياري)</span><textarea name="experience" rows={4} maxLength={1000} placeholder="شاركنا ما تود إضافته"/></label><button className="primary-button" type="submit" disabled={status==="sending"}>{status==="sending"?"جارٍ إرسال الطلب…":"إرسال طلب الانضمام"}</button>{status==="sent"&&<p className="form-feedback success"><CheckCircle2 size={17}/> وصل طلبك، سنكون على تواصل قريبًا.</p>}{status==="error"&&<p className="form-feedback error">تعذر إرسال الطلب. تحقق من اتصالك وحاول مجددًا.</p>}</form></div></section></main>;
}
