import { CalendarDays, Clock3, MapPin } from "lucide-react";

export const metadata = { title: "الفعاليات | جمعية شباب ابنينعدي" };

const events = [
  { day: "٢٢", month: "ديسمبر", year: "٢٠٢٦", kind: "نشاط بيئي", title: "يوم تشجير الوادي", time: "٨:٣٠ صباحًا", place: "ساحة القرية", status: "قادم", description: "نلتقي لزراعة شتلات محلية والعناية بالمساحات الخضراء في الوادي." },
  { day: "٢٨", month: "ديسمبر", year: "٢٠٢٦", kind: "ورشة تعليمية", title: "حكايات وقراءة للصغار", time: "٤:٠٠ عصرًا", place: "مكتبة الجمعية", status: "قادم", description: "ساعة من القراءة والأنشطة الإبداعية للأطفال وأسرهم." },
  { day: "٠٤", month: "يناير", year: "٢٠٢٧", kind: "لقاء مجتمعي", title: "أفكار تصنع الفرق", time: "٦:٠٠ مساءً", place: "قاعة البلدية", status: "قادم", description: "لقاء مفتوح لتبادل الأفكار ورسم أولويات العمل المجتمعي للعام الجديد." },
  { day: "١٥", month: "نوفمبر", year: "٢٠٢٦", kind: "ورشة تدريبية", title: "مهارات العمل التطوعي", time: "٥:٠٠ مساءً", place: "مركز الجمعية", status: "منتهية", description: "تعرّف المشاركون على تنظيم المبادرات وبناء فرق العمل والتواصل الفعال." },
  { day: "٠٢", month: "نوفمبر", year: "٢٠٢٦", kind: "نشاط مجتمعي", title: "يوم القرية المفتوح", time: "١٠:٠٠ صباحًا", place: "ساحة ابنينعدي", status: "منتهية", description: "يوم عائلي جمع أهل القرية حول أنشطة للأطفال وأركان تعريفية بالمبادرات." },
];

export default function EventsPage() {
  return <main className="inner-page"><section className="page-hero compact"><div className="container"><span className="section-kicker"><CalendarDays size={15}/> على موعد معكم</span><h1>فعاليات تجمعنا</h1><p>مساحات للقاء والتعلّم والعمل معًا في ابنينعدي.</p></div></section><section className="section"><div className="container"><h2 className="section-title event-group-title">الفعاليات القادمة</h2><div className="event-page-list">{events.filter(event=>event.status==="قادم").map(event=><EventCard key={event.title} event={event}/>)}</div><h2 className="section-title event-group-title past-title">فعاليات سابقة</h2><div className="event-page-list">{events.filter(event=>event.status==="منتهية").map(event=><EventCard key={event.title} event={event}/>)}</div></div></section></main>;
}

function EventCard({ event }: { event: typeof events[number] }) {
  return <article className="event-full-card"><div className="event-date large"><b>{event.day}</b><small>{event.month}</small><small>{event.year}</small></div><div className="event-info"><div className="event-title-line"><span className="event-type">{event.kind}</span><span className={event.status==="قادم"?"status-badge upcoming":"status-badge past"}>{event.status}</span></div><h3>{event.title}</h3><p className="event-description">{event.description}</p><div className="event-details"><span><Clock3 size={14}/>{event.time}</span><span><MapPin size={14}/>{event.place}</span></div></div></article>;
}
