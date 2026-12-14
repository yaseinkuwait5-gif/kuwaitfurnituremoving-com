import { Link } from "@tanstack/react-router";
import { ArrowUpLeft, Clock3, Menu, MessageCircle, Phone, Truck, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { business, whatsappUrl } from "@/lib/moving";

export function ContactButtons({ className = "" }: { className?: string }) {
  return <div className={`flex flex-wrap gap-3 ${className}`}>
    <Button asChild size="lg" className="h-12 gap-3"><a href={`tel:+${business.internationalPhone}`}><Phone />اتصل الآن <span dir="ltr">{business.phone}</span></a></Button>
    <Button asChild size="lg" className="whatsapp-button h-12 gap-3"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer"><MessageCircle />تواصل واتساب<ArrowUpLeft /></a></Button>
  </div>;
}

export function MovingLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <>
    <div className="announcement"><div className="site-container flex items-center justify-between gap-3"><span>نقلة جديدة، بداية أريح. خصم يصل إلى <b>40%</b></span><span className="flex items-center gap-2"><Clock3 size={14} />متواجدون 24 ساعة</span></div></div>
    <header className="site-header"><div className="site-container header-inner">
      <Link to="/" className="brand"><img src="/logo.webp" alt="شعار نقل عفش الكويت الحسن والحسين" className="brand-logo" width="48" height="48" /><span><strong>نقل عفش الكويت 24 ساعة</strong><small>نقل عفش الحسن والحسين الأفضل لأثاث منزلك</small></span></Link>
      <nav className="desktop-nav" aria-label="القائمة الرئيسية"><Link to="/">الرئيسية</Link><a href="/#services">خدماتنا</a><a href="/#areas">مناطق الخدمة</a><a href="/#gallery">أعمالنا</a><Link to="/blog" search={{ q: "", page: 1 }}>المقالات</Link></nav>
      <Button asChild className="header-cta"><a href="/#booking-form">اطلب عرض سعر<ArrowUpLeft /></a></Button>
      <Button variant="ghost" size="icon" className="mobile-menu-button" aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
    </div>{menuOpen && <nav className="mobile-nav" aria-label="قائمة الجوال" onClick={() => setMenuOpen(false)}><Link to="/">الرئيسية</Link><a href="/#services">خدماتنا</a><a href="/#areas">مناطق الخدمة</a><a href="/#gallery">أعمالنا</a><Link to="/blog" search={{ q: "", page: 1 }}>المقالات</Link><a href="/#booking-form">اطلب عرض سعر</a></nav>}</header>
    <main>{children}</main>
    <footer className="site-footer"><div className="site-container footer-grid"><div><Link to="/" className="brand"><img src="/logo.webp" alt="شعار نقل عفش الكويت الحسن والحسين" className="brand-logo" width="48" height="48" /><span><strong>نقل عفش الكويت 24 ساعة</strong><small>نقل عفش الحسن والحسين الأفضل لأثاث منزلك</small></span></Link><p>من أول قطعة إلى آخرها، معكم في كل خطوة.</p></div><div><h3>تواصل معنا</h3><a href={`tel:+${business.internationalPhone}`} dir="ltr">+965 {business.phone}</a><a href="mailto:Yaseinkuwait5@gmail.com">Yaseinkuwait5@gmail.com</a><p>15 شارع تونس، حولي، الكويت</p></div><div><h3>روابط تهمك</h3><Link to="/blog" search={{ q: "", page: 1 }}>جميع المقالات والصفحات</Link><a href="/#guarantee">سياسة الضمان</a><a href="/#faq">الأسئلة الشائعة</a><a href="https://www.facebook.com/naqlafshq8" target="_blank" rel="noopener noreferrer">فيسبوك</a><a href="https://youtube.com/@naqlafshnasthi" target="_blank" rel="noopener noreferrer">يوتيوب</a></div></div><div className="site-container footer-bottom">© 2026 الحسن والحسين لنقل الأثاث. جميع الحقوق محفوظة.<span>نخدم جميع محافظات الكويت</span></div></footer>
    <div className="mobile-contact" aria-label="تواصل سريع"><Button asChild><a href={`tel:+${business.internationalPhone}`}><Phone />اتصل الآن</a></Button><Button asChild className="whatsapp-button"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer"><MessageCircle />واتساب</a></Button></div>
  </>;
}