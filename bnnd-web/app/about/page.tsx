import { Award, Eye, HeartHandshake, Leaf, Target, Users } from "lucide-react";

export const metadata = { title: "من نحن | جمعية شباب ابنينعدي" };

const values = [
  { icon: HeartHandshake, title: "روح الفريق", text: "نؤمن أن التعاون يجمع الطاقات ويحوّل الأفكار إلى أثر ملموس." },
  { icon: Award, title: "المسؤولية", text: "نلتزم بالشفافية واحترام احتياجات أهلنا وموارد مجتمعنا." },
  { icon: Leaf, title: "الاستدامة", text: "نخطط لمبادرات تدوم وتمنح الأجيال القادمة فرصًا أفضل." },
  { icon: Users, title: "المشاركة", text: "نصغي للجميع ونفتح المجال لكل شاب وشابة للمساهمة." },
];

export default function AboutPage() {
  return <main className="inner-page"><section className="page-hero"><div className="container"><span className="section-kicker">حكايتنا منذ ٢٠١٦</span><h1>من قلب ابنينعدي،<br/><span>بدأت الحكاية.</span></h1><p>مجموعة من الشباب آمنوا بأن خدمة المجتمع تبدأ بخطوة، وأن العمل معًا قادر على صناعة مستقبل أجمل.</p></div></section>
    <section className="section"><div className="container about-story"><div><span className="section-kicker">قصتنا</span><h2 className="section-title">شباب يجمعهم حب المكان</h2><p>انطلقت جمعية شباب ابنينعدي عام ٢٠١٦ بمبادرة أهلية شبابية، لتكون مساحة يلتقي فيها أبناء القرية حول أفكار عملية تخدم الناس وتطوّر المكان. بدأنا بأنشطة صغيرة، ومع كل مبادرة كبرت دائرة الأصدقاء والمتطوعين والشركاء.</p><p>اليوم نعمل في التعليم والتنمية والبيئة والعمل المجتمعي، ونواصل بناء فرص يشارك فيها الجميع ويشعرون بأن أثرهم حاضر.</p></div><div className="story-card"><div className="story-card-icon"><HeartHandshake size={28}/></div><strong>٨ سنوات</strong><span>من العمل والعطاء المشترك</span><div className="story-divider"/><strong>٣٥٠+</strong><span>متطوع ومتطوعة في مجتمعنا</span></div></div></section>
    <section className="section values-section"><div className="container"><div className="section-head"><div><span className="section-kicker">ما يقود عملنا</span><h2 className="section-title">رؤيتنا ورسالتنا وقيمنا</h2></div></div><div className="vision-grid"><article className="vision-card"><Eye/><h3>رؤيتنا</h3><p>مجتمع متماسك يشارك شبابه في تنميته، ويمنح أبناءه فرصًا للمعرفة والعمل والحياة الكريمة.</p></article><article className="vision-card"><Target/><h3>رسالتنا</h3><p>تمكين الشباب وتعزيز المشاركة المجتمعية عبر مبادرات مستدامة تستجيب لاحتياجات ابنينعدي.</p></article></div><div className="values-grid">{values.map(({icon:Icon,title,text})=><article className="value-card" key={title}><span><Icon size={20}/></span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <section className="section"><div className="container team-panel"><div><span className="section-kicker">فريقنا</span><h2 className="section-title">مجتمع من المتطوعين</h2><p>يجمع فريقنا متطوعين ومتطوعات من تخصصات وأعمار مختلفة. يساهم كل شخص بما يعرفه ويحبّه، من تنظيم الفعاليات والتعليم إلى التواصل والخدمات الميدانية.</p></div><div className="team-stat"><Users size={30}/><strong>٣٥٠+</strong><span>يد تعمل من أجل مجتمعنا</span></div></div></section>
  </main>;
}
