import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useState, type FormEvent } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
export const Route=createFileRoute('/auth')({head:()=>({meta:[{title:'دخول إدارة الموقع | الحسن والحسين'},{name:'robots',content:'noindex, nofollow'}]}),component:Auth});
function Auth(){
 const navigate=useNavigate(); const [mode,setMode]=useState<'login'|'signup'|'reset'>('login'); const [busy,setBusy]=useState(false); const [message,setMessage]=useState('');
 async function submit(e:FormEvent<HTMLFormElement>){ e.preventDefault();setBusy(true);setMessage('');
 const f=new FormData(e.currentTarget),email=String(f.get('email')),password=String(f.get('password')??'');
 try {
 if(mode==='reset'){ const {error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:window.location.origin+'/reset-password'});if(error)throw error;setMessage('إذا كان البريد مسجلاً، ستصلك رسالة لإعادة تعيين كلمة المرور.'); }
 else if(mode==='signup'){ const {error}=await supabase.auth.signUp({email,password,options:{emailRedirectTo:window.location.origin+'/auth'}});if(error)throw error;setMessage('راجع بريدك لتأكيد الحساب، ثم سجل الدخول. صلاحية التعديل مخصصة لبريد المسؤول المعتمد فقط.'); }
 else {const {error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;await navigate({to:'/admin'});}
 }catch{setMessage('تعذر إتمام الطلب. تحقق من البريد وكلمة المرور وتأكيد الحساب، ثم حاول مجدداً.');}finally{setBusy(false);}
 }
 return <main className="cms-auth"><div className="cms-card"><span className="eyebrow">الحسن والحسين</span><h1>إدارة محتوى الموقع</h1><p>دخول آمن للمسؤول. المحتوى والروابط الأصلية محفوظة.</p><form onSubmit={submit}><label>البريد الإلكتروني<Input name="email" type="email" required autoComplete="email"/></label>{mode!=='reset'&&<label>كلمة المرور<Input name="password" type="password" required minLength={8} autoComplete={mode==='signup'?'new-password':'current-password'}/></label>}<Button disabled={busy} type="submit">{busy?'جارٍ الإرسال…':mode==='login'?'تسجيل الدخول':mode==='signup'?'إنشاء حساب المسؤول':'إرسال رابط الاستعادة'}</Button></form><div className="cms-actions"><Button variant="outline" onClick={()=>{setMode(mode==='signup'?'login':'signup');setMessage('');}}>{mode==='signup'?'لدي حساب':'إنشاء حساب'}</Button><Button variant="ghost" onClick={()=>{setMode(mode==='reset'?'login':'reset');setMessage('');}}>{mode==='reset'?'العودة للدخول':'نسيت كلمة المرور؟'}</Button></div>{message&&<p role="status">{message}</p>}<Link to="/">العودة للموقع</Link></div></main>;
}
