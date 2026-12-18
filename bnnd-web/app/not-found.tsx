import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

export default function NotFound() {
  return <main className="not-found"><span className="not-found-icon"><Search size={30}/></span><p className="section-kicker">٤٠٤</p><h1>هذه الصفحة غير موجودة</h1><p>قد يكون الرابط غير صحيح أو أن الصفحة نُقلت.</p><Link className="primary-button" href="/">العودة إلى الرئيسية <ArrowRight size={16}/></Link></main>;
}
