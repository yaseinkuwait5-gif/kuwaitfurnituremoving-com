import { createFileRoute,Link,useNavigate } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { queryOptions,useSuspenseQuery,useMutation,useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { contentManifest,contentQueryOptions } from '@/lib/content';
import { getAdminAccess,getContentOverride,saveContentOverride,getContentRevisions } from '@/lib/cms.functions';
import { homeCopyDefaults,homeCopyLabels,resolveHomeCopy,type ContentOverride } from '@/lib/cms';
const accessOptions=()=>queryOptions({queryKey:['admin-access'],queryFn:()=>getAdminAccess()});
export const Route=createFileRoute('/_authenticated/admin')({
 loader:({context})=>context.queryClient.ensureQueryData(accessOptions()),
 head:()=>({meta:[{title:'لوحة التحكم | الحسن والحسين'},{name:'robots',content:'noindex, nofollow'}]}),
 errorComponent:()=> <main className="cms-auth"><div className="cms-card"><h1>تعذر فتح لوحة التحكم</h1><Link to="/auth">العودة لتسجيل الدخول</Link></div></main>,
 notFoundComponent:()=> <p>الصفحة غير موجودة</p>,component:Admin,
});
function Admin(){const {data:access}=useSuspenseQuery(accessOptions()); const [key,setKey]=useState('home-copy');const queryClient=useQueryClient();const navigate=useNavigate();
 async function logout(){await queryClient.cancelQueries();queryClient.clear();await supabase.auth.signOut();await navigate({to:'/auth',replace:true});}
 return <main className="cms-shell"><header className="cms-header"><div><span className="eyebrow">الحسن والحسين</span><h1>لوحة إدارة المحتوى</h1></div><div className="cms-actions"><Button asChild variant="outline"><Link to="/">مشاهدة الموقع</Link></Button><Button variant="ghost" onClick={logout}>تسجيل الخروج</Button></div></header>{!access.allowed?<div className="cms-card"><h2>لا توجد صلاحية تعديل لهذا الحساب</h2><p>تأكد من الدخول ببريد المسؤول yaseinkuwait5@gmail.com بعد تأكيد البريد.</p></div>:<><div className="cms-notice">الروابط ثابتة. النصوص والصور الأصلية لا تُحذف. حفظ التعديل يحدّث المحتوى مباشرة بعد إعادة فتح الصفحة.</div><div className="cms-grid"><aside className="cms-card"><label>اختر ما تريد تعديله<select aria-label="اختر ما تريد تعديله" value={key} onChange={e=>setKey(e.target.value)}><option value="home-copy">نصوص الصفحة الرئيسية وطلب النقل</option>{contentManifest.map(p=><option key={p.id} value={p.id}>{p.path? p.title:'محتوى وسيو الصفحة الرئيسية'}</option>)}</select></label><p>عدد الصفحات المتاحة: {contentManifest.length}</p><p>الصفحات المدمجة غير قابلة للتعديل هنا، وتحويلاتها محفوظة.</p></aside><Editor key={key} contentKey={key}/></div></> }</main>;
}
function Editor({contentKey}:{contentKey:string}){
 const {data:override}=useSuspenseQuery(queryOptions({queryKey:['cms-override',contentKey],queryFn:()=>getContentOverride({data:{key:contentKey}})}));
 const page=contentManifest.find(p=>String(p.id)===contentKey);
 const {data:original}=useSuspenseQuery(contentQueryOptions(page?.id??702));
 const [draft,setDraft]=useState<ContentOverride>(()=>contentKey==='home-copy'?{homeCopy:resolveHomeCopy(override)}:{title:original.title,description:original.description,intro:original.editorial?.intro??'',heading:original.editorial?.heading??'',points:original.editorial?.points??[],faq:original.editorial?.faq??[],body:original.body??'',...override});
 const [history,setHistory]=useState<{id:string;created_at:string;data:ContentOverride}[]>([]);const [message,setMessage]=useState('');const queryClient=useQueryClient();
 const save=useServerFn(saveContentOverride), revisions=useServerFn(getContentRevisions);
 const mutation=useMutation({mutationFn:save,onSuccess:async()=>{await queryClient.invalidateQueries({queryKey:['original-content']});await queryClient.invalidateQueries({queryKey:['cms-override',contentKey]});await queryClient.invalidateQueries({queryKey:['home-copy']});setMessage('تم حفظ التعديلات. افتح الصفحة لمشاهدة المحتوى الجديد.');},onError:()=>setMessage('تعذر الحفظ؛ لم نفقد نصك. حاول مجدداً.')});
 const historyMutation=useMutation({mutationFn:revisions,onSuccess:rows=>setHistory(rows),onError:()=>setMessage('تعذر تحميل النسخ السابقة')});
 const field=(name:'title'|'description'|'intro'|'heading'|'body',label:string)=><label>{label}<textarea rows={name==='body'?8:3} value={draft[name]??''} onChange={e=>setDraft({...draft,[name]:e.target.value})}/></label>;
 return <section className="cms-card cms-editor"><h2>{contentKey==='home-copy'?'نصوص الرئيسية':page?.title}</h2>{page&&<><label>رابط الصفحة — ثابت<Input readOnly value={`https://kuwaitfurnituremoving.com/${page.path}${page.path?'/':''}`} dir="ltr"/></label><p>المحتوى المستورد يبقى محفوظاً؛ النص الإضافي يظهر بجواره. لا تضف أكواد؛ اكتب نصاً عادياً.</p></>}
 <form onSubmit={e=>{e.preventDefault();setMessage('');mutation.mutate({data:{key:contentKey,data:draft}});}}>
 {contentKey==='home-copy'?(Object.keys(homeCopyDefaults) as (keyof typeof homeCopyDefaults)[]).map(k=><label key={k}>{homeCopyLabels[k]}<textarea rows={3} value={draft.homeCopy?.[k]??''} onChange={e=>setDraft({...draft,homeCopy:{...draft.homeCopy,[k]:e.target.value}})}/></label>):<>{field('title','عنوان الصفحة ومحركات البحث')}{field('description','وصف محركات البحث')}{field('intro','مقدمة الصفحة')}{field('heading','عنوان المحتوى التحريري')}<label>النقاط الرئيسية — كل نقطة في سطر<textarea rows={5} value={(draft.points??[]).join('\n')} onChange={e=>setDraft({...draft,points:e.target.value.split('\n').filter(Boolean)})}/></label>{field('body','نص إضافي للصفحة')}<h3>الأسئلة الشائعة</h3>{(draft.faq??[]).map((item,i)=><fieldset key={i}><label>السؤال {i+1}<Input value={item.q} onChange={e=>setDraft({...draft,faq:draft.faq?.map((f,n)=>n===i?{...f,q:e.target.value}:f)??[]})}/></label><label>الإجابة {i+1}<textarea value={item.a} onChange={e=>setDraft({...draft,faq:draft.faq?.map((f,n)=>n===i?{...f,a:e.target.value}:f)??[]})}/></label><Button type="button" variant="ghost" onClick={()=>setDraft({...draft,faq:draft.faq?.filter((_,n)=>n!==i)??[]})}>إزالة السؤال {i+1}</Button></fieldset>)}<Button type="button" variant="outline" onClick={()=>setDraft({...draft,faq:[...draft.faq??[],{q:'',a:''}]})}>إضافة سؤال</Button></>}
 <div className="cms-actions"><Button type="submit" disabled={mutation.isPending}>{mutation.isPending?'جارٍ الحفظ…':'حفظ التعديلات'}</Button><Button type="button" variant="outline" onClick={()=>historyMutation.mutate({data:{key:contentKey}})}>عرض النسخ السابقة</Button>{page&&<Button asChild variant="outline"><Link to="/$" params={{_splat:page.path}}>مشاهدة الصفحة</Link></Button>}</div>
 </form>{message&&<p role="status">{message}</p>}{historyMutation.isSuccess&&<div><h3>النسخ السابقة</h3>{!history.length&&<p>لا توجد نسخ سابقة بعد.</p>}{history.map(r=><div key={r.id} className="cms-actions"><span>{new Date(r.created_at).toLocaleString('ar-KW')}</span><Button variant="outline" onClick={()=>{setDraft(r.data);setMessage('تم تحميل النسخة في المحرر؛ اضغط حفظ لاعتمادها.');}}>تحميل هذه النسخة</Button></div>)}</div>}
 </section>;
}
