"use client";

import { FormEvent, useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { db } from "@/lib/firebase";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle"|"sending"|"sent"|"error">("idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const form = new FormData(event.currentTarget);
    try {
      await addDoc(collection(db, "requests"), {
        kind: "contact", name: String(form.get("name")).trim(), phone: String(form.get("phone")).trim(),
        email: String(form.get("email")).trim(), message: String(form.get("message")).trim(),
        status: "new", createdAt: serverTimestamp(),
      });
      event.currentTarget.reset();
      setStatus("sent");
    } catch { setStatus("error"); }
  }
  return <main className="inner-page"><section className="page-hero compact"><div className="container"><span className="section-kicker">نحن هنا للاستماع</span><h1>تواصل معنا</h1><p>لديك سؤال أو اقتراح؟ يسعد فريق الجمعية أن يسمع منك.</p></div></section><section className="section"><div className="container contact-layout"><div className="contact-info"><h2>يسعدنا تواصلك</h2><p>راسلنا أو تفضل بزيارة مقر الجمعية. فريقنا يتابع الرسائل خلال أيام العمل.</p><a href="tel:+963933123456" className="contact-item"><span><Phone size={19}/></span><div><small>الهاتف</small><b dir="ltr">٠٩٣٣ ١٢٣ ٤٥٦</b></div></a><a href="mailto:hello@ebnineddi.org" className="contact-item"><span><Mail size={19}/></span><div><small>البريد الإلكتروني</small><b>hello@ebnineddi.org</b></div></a><div className="contact-item"><span><MapPin size={19}/></span><div><small>العنوان</small><b>ابنينعدي، ريف دمشق</b></div></div><div className="contact-hours"><b>ساعات استقبالكم</b><p>الأحد – الخميس، ٩:٠٠ صباحًا – ٤:٠٠ عصرًا</p></div></div><form className="form-card" onSubmit={submit}><h2>أرسل رسالة</h2><p>املأ الحقول التالية وسنعاود التواصل معك.</p><label>الاسم الكامل<input required name="name" autoComplete="name" maxLength={100} placeholder="اكتب اسمك"/></label><div className="form-row"><label>رقم الهاتف<input required name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder="٠٩٣٣ ١٢٣ ٤٥٦"/></label><label>البريد الإلكتروني <span className="optional">(اختياري)</span><input name="email" type="email" autoComplete="email" maxLength={150} placeholder="name@example.com"/></label></div><label>رسالتك<textarea required name="message" rows={5} maxLength={2000} placeholder="كيف يمكننا مساعدتك؟"/></label><button className="primary-button" type="submit" disabled={status==="sending"}>{status==="sending"?"جارٍ الإرسال…":<>إرسال الرسالة <Send size={15}/></>}</button>{status==="sent"&&<p className="form-feedback success"><CheckCircle2 size={17}/> وصلت رسالتك، شكرًا لتواصلك معنا.</p>}{status==="error"&&<p className="form-feedback error">تعذر إرسال الرسالة. تحقق من اتصالك وحاول مجددًا.</p>}</form></div></section></main>;
}
