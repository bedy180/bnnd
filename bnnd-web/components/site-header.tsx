"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeartHandshake, Mail, Menu, Moon, Mountain, Phone, Sun, X, ArrowLeft } from "lucide-react";

const navItems = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "من نحن" },
  { href: "/initiatives", label: "مبادراتنا" },
  { href: "/events", label: "الفعاليات" },
  { href: "/contact", label: "تواصل معنا" },
  { href: "/join", label: "انضم إلينا", mobileOnly: true },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("bnnd-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const useDark = saved ? saved === "dark" : prefersDark;
    setDark(useDark);
    document.documentElement.dataset.theme = useDark ? "dark" : "light";
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    window.localStorage.setItem("bnnd-theme", next ? "dark" : "light");
  }

  return <>
    <div className="topbar"><div className="container topbar-inner"><div className="top-note"><span><HeartHandshake size={14}/> أهلًا بكم في جمعية شباب ابنينعدي</span></div><div className="top-contact"><a href="tel:+963933123456"><Phone size={12}/> ٠٩٣٣ ١٢٣ ٤٥٦</a><a href="mailto:hello@ebnineddi.org"><Mail size={13}/> تواصلوا معنا</a></div></div></div>
    <header className="header"><div className="container header-inner">
      <Link className="brand" href="/" aria-label="جمعية شباب ابنينعدي، الرئيسية"><span className="brand-mark"><Mountain size={25}/></span><span className="brand-copy"><strong>جمعية شباب ابنينعدي</strong><small>معًا نصنع أثرًا يدوم</small></span></Link>
      <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="التنقل الرئيسي">{navItems.map((item)=><Link key={item.href} href={item.href} aria-current={pathname===item.href?"page":undefined} className={`${pathname===item.href?"active":""}${item.mobileOnly?" nav-join-link":""}`}>{item.label}</Link>)}</nav>
      <div className="header-actions"><button className="icon-button" onClick={toggleTheme} aria-label={dark?"تفعيل الوضع الفاتح":"تفعيل الوضع الداكن"}>{dark?<Sun size={18}/>:<Moon size={18}/>}</button><Link className="join-button" href="/join">انضم إلينا <ArrowLeft size={15}/></Link><button className="icon-button mobile-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label={menuOpen?"إغلاق القائمة":"فتح القائمة"} aria-expanded={menuOpen}>{menuOpen?<X size={19}/>:<Menu size={19}/>}</button></div>
    </div></header>
    <nav className="mobile-bottom" aria-label="التنقل السريع">{[{href:"/",label:"الرئيسية",icon:Mountain},{href:"/initiatives",label:"مبادراتنا",icon:HeartHandshake},{href:"/events",label:"الفعاليات",icon:Phone},{href:"/contact",label:"تواصل",icon:Mail}].map(({href,label,icon:Icon})=><Link href={href} key={href} aria-current={pathname===href?"page":undefined}><Icon/><span>{label}</span></Link>)}</nav>
  </>;
}
