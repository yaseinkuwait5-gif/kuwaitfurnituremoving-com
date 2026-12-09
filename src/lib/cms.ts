import { z } from 'zod';
import { contentManifest } from './content';
export const homeCopyDefaults = {
  heroTitle: 'نقل عفش الكويت', heroSubtitle: 'نقلة مرتّبة. وبال مرتاح.',
  heroDescription: 'من أول قطعة إلى آخرها. فريق يتولى الفك والتغليف والنقل والتركيب، وأنت تبدأ حكايتك في بيتك الجديد.',
  servicesTitle: 'خدماتنا، من الباب للباب', servicesDescription: 'خدمة كاملة أو قطعة واحدة، نرتب النقل على قد احتياجك.',
  bookingTitle: 'وين بتكون نقلتك الجاية؟', bookingDescription: 'املأ بيانات نقلتك، ونتواصل معك لتأكيد التفاصيل وإعطائك تقديراً مناسباً.',
  bookingBenefits: 'السعر واضح قبل الاتفاق\nموعد يناسبك، طوال الأسبوع\nفك، تغليف، نقل وتركيب',
  areasTitle: 'نخدم جميع محافظات الكويت', areasDescription: 'اذكر منطقتك الحالية والجديدة، ونرتب لك الفريق والسيارة المناسبين.',
  closingTitle: 'جاهزين لنقلتك الجاية', closingDescription: 'أرسل تفاصيلك، وخلّ الباقي علينا.',
};
export const homeCopyLabels: Record<keyof typeof homeCopyDefaults,string> = {
 heroTitle:'عنوان بداية الرئيسية',heroSubtitle:'العنوان الفرعي',heroDescription:'وصف بداية الرئيسية',servicesTitle:'عنوان الخدمات',servicesDescription:'وصف الخدمات',bookingTitle:'عنوان طلب النقل',bookingDescription:'وصف طلب النقل',bookingBenefits:'مميزات طلب النقل (كل ميزة في سطر)',areasTitle:'عنوان مناطق الخدمة',areasDescription:'وصف مناطق الخدمة',closingTitle:'عنوان نهاية الرئيسية',closingDescription:'وصف نهاية الرئيسية',
};
const text = z.string().max(20000);
export const overrideSchema = z.object({
 title:z.string().max(250).optional(), description:z.string().max(1000).optional(),
 intro:text.optional(), heading:z.string().max(250).optional(), points:z.array(text).max(50).optional(),
 faq:z.array(z.object({q:z.string().min(1).max(500),a:text.min(1)})).max(30).optional(),
 body:text.optional(), homeCopy:z.object(Object.fromEntries(Object.keys(homeCopyDefaults).map(k=>[k,text]))).partial().optional(),
}).strict();
export type ContentOverride = z.infer<typeof overrideSchema>;
export function validateContentKey(key:string) {
 if (key==='home-copy') return key;
 if (!contentManifest.some(p=>String(p.id)===key)) throw new Error('لا يمكن تعديل رابط مدمج أو غير موجود');
 return key;
}
export const saveContentSchema = z.object({key:z.string().transform(validateContentKey),data:overrideSchema});
export function resolveHomeCopy(data?: ContentOverride | null) {
 const result={...homeCopyDefaults};
 for(const k of Object.keys(result) as (keyof typeof result)[]) { const v=data?.homeCopy?.[k]; if(typeof v==='string') result[k]=v; }
 return result;
}
