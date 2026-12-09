import { useState, type FormEvent } from "react";
import { ArrowUpLeft, Check, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { bookingMessage, services, whatsappUrl } from "@/lib/moving";

import { homeCopyDefaults } from '@/lib/cms';
export function BookingForm({ copy = homeCopyDefaults }: { copy?: typeof homeCopyDefaults }) {
  const [sent, setSent] = useState(false);
  const [destination, setDestination] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const get = (key: string) => String(form.get(key) ?? "").trim();
    const url = whatsappUrl(bookingMessage({ name: get("name"), phone: get("phone"), from: get("from"), to: get("to"), service: get("service"), date: get("date"), notes: get("notes") }));
    setDestination(url); setSent(true);
    window.open(url, "_blank", "noopener,noreferrer");
  }
  return <section id="booking-form" className="booking-section"><div className="site-container booking-grid"><div><span className="eyebrow">خلّ تفاصيل النقل علينا</span><h2>{copy.bookingTitle}</h2><p>{copy.bookingDescription}</p><ul className="booking-benefits">{copy.bookingBenefits.split("\n").filter(Boolean).map((item,i)=><li key={i}><Check />{item}</li>)}</ul></div><form onSubmit={submit} className="quote-form"><div className="form-grid">
    <label>الاسم<Input required name="name" autoComplete="name" placeholder="اسمك الكريم" /></label>
    <label>رقم الهاتف<Input required name="phone" type="tel" autoComplete="tel" pattern="[+0-9 ()-]{8,20}" placeholder="رقم للتواصل" /></label>
    <label>من وين؟<Input required name="from" placeholder="المنطقة والعنوان الحالي" /></label>
    <label>إلى وين؟<Input required name="to" placeholder="المنطقة والعنوان الجديد" /></label>
    <label>نوع الخدمة<select name="service" defaultValue={services[0]}>{services.map(service => <option key={service}>{service}</option>)}</select></label>
    <label>تاريخ النقل<Input name="date" type="date" /></label>
    <label className="form-full">تفاصيل إضافية<textarea name="notes" rows={2} placeholder="الدور، وجود مصعد، قطع ثقيلة أو حساسة..." /></label>
    </div><Button className="whatsapp-button h-12 w-full" type="submit"><MessageCircle />اطلب عرض سعرك عبر واتساب<ArrowUpLeft /></Button><p className="form-note">بياناتك تُستخدم لترتيب النقل فقط. تأكيد الحجز بعد الاتفاق.</p>{sent && <div role="status" className="booking-status">طلبك جاهز؛ أرسله من واتساب لإكمال التواصل.<a href={destination} target="_blank" rel="noopener noreferrer">فتح واتساب مجدداً</a></div>}</form></div></section>;
}