import Link from "next/link";
import { Check, Facebook, Mail, MapPin, Mountain, Phone } from "lucide-react";

export function SiteFooter() {
  return <footer className="footer"><div className="container"><div className="footer-grid">
    <div className="footer-brand"><Link className="brand" href="/"><span className="brand-mark"><Mountain size={25}/></span><span className="brand-copy"><strong>جمعية شباب ابنينعدي</strong><small>معًا نصنع أثرًا يدوم</small></span></Link><p>جمعية أهلية شبابية تعمل على تمكين الشباب وخدمة المجتمع في ابنينعدي، بالإيمان والعمل وروح الفريق.</p><div className="socials"><a href="https://facebook.com" aria-label="فيسبوك"><Facebook size={15}/></a><a href="mailto:hello@ebnineddi.org" aria-label="البريد الإلكتروني"><Mail size={15}/></a></div></div>
    <div className="footer-col"><h4>روابط سريعة</h4><Link href="/about">من نحن</Link><Link href="/initiatives">مبادراتنا</Link><Link href="/events">الفعاليات</Link><Link href="/join">تطوّع معنا</Link></div>
    <div className="footer-col"><h4>معلومات التواصل</h4><p><MapPin size={14}/> ابنينعدي، ريف دمشق</p><a href="tel:+963933123456"><Phone size={14}/> ٠٩٣٣ ١٢٣ ٤٥٦</a><a href="mailto:hello@ebnineddi.org"><Mail size={14}/> hello@ebnineddi.org</a></div>
    <div className="footer-col"><h4>ساعات العمل</h4><p>الأحد – الخميس</p><p>٩:٠٠ صباحًا – ٤:٠٠ عصرًا</p><p>نسعد بزيارتكم دائمًا</p></div>
  </div><div className="copyright"><span>© ٢٠٢٦ جمعية شباب ابنينعدي. جميع الحقوق محفوظة.</span><span>صُنع بمحبة في ابنينعدي <Check size={12}/></span></div></div></footer>;
}
