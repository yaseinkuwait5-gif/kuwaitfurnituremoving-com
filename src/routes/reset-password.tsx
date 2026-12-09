import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect,useState,type FormEvent } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
export const Route=createFileRoute('/reset-password')({head:()=>({meta:[{title:'استعادة كلمة المرور | الحسن والحسين'},{name:'robots',content:'noindex, nofollow'}]}),component:Reset});
function Reset(){const [recovery,setRecovery]=useState(false),[message,setMessage]=useState(''),[busy,setBusy]=useState(false);
 useEffect(()=>{setRecovery(new URLSearchParams(window.location.hash.slice(1)).get('type')==='recovery'); const {data}=supabase.auth.onAuthStateChange(event=>{if(event==='PASSWORD_RECOVERY')setRecovery(true);});return()=>data.subscription.unsubscribe();},[]);
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);const password=String(new FormData(e.currentTarget).get('password'));const {error}=await supabase.auth.updateUser({password});setMessage(error?'تعذر تغيير كلمة المرور. اطلب رابطاً جديداً.':'تم تغيير كلمة المرور. يمكنك الآن تسجيل الدخول.');setBusy(false);}
 return <main className="cms-auth"><div className="cms-card"><h1>كلمة مرور جديدة</h1>{recovery?<form onSubmit={submit}><label>كلمة المرور الجديدة<Input type="password" name="password" required minLength={8} autoComplete="new-password"/></label><Button disabled={busy}>حفظ كلمة المرور</Button></form>:<p>افتح رابط استعادة كلمة المرور المرسل إلى بريدك.</p>}{message&&<p role="status">{message}</p>}<Link to="/auth">تسجيل الدخول</Link></div></main>;}
