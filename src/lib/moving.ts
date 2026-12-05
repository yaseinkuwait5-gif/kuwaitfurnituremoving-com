export const business = {
  phone: "66086563",
  internationalPhone: "96566086563",
  startingPrice: 15,
  maximumDiscount: 40,
  experienceYears: 15,
  hours: 24,
};

export const areas = ["العاصمة", "حولي", "الفروانية", "الأحمدي", "مبارك الكبير", "الجهراء"];
export const services = ["نقل عفش كامل", "فك وتركيب الأثاث", "تغليف الأثاث", "هاف لوري ووانيت", "نقل بالقطعة", "نجار ايكيا", "قط أغراض", "عمال نقل عفش", "نقل المكاتب", "تخزين الأثاث"];

export function whatsappUrl(message = "السلام عليكم، أريد الاستفسار عن نقل عفش في الكويت.") {
  return `https://wa.me/${business.internationalPhone}?text=${encodeURIComponent(message)}`;
}

export function bookingMessage(data: { name: string; phone: string; from: string; to: string; service: string; date: string; notes: string }) {
  return `السلام عليكم، أريد طلب عرض سعر لنقل العفش.\nالاسم: ${data.name}\nالهاتف: ${data.phone}\nمن: ${data.from}\nإلى: ${data.to}\nالخدمة: ${data.service}\nموعد النقل: ${data.date || "حسب الاتفاق"}\nملاحظات: ${data.notes || "لا توجد"}`;
}