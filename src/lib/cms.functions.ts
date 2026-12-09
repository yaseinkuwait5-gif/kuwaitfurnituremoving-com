import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { overrideSchema, saveContentSchema } from './cms';
export const getContentOverride = createServerFn({method:'GET'})
 .inputValidator(z.object({key:z.string().max(100)}))
 .handler(async({data})=>{
  const {readPublicOverride}=await import('./cms.server');
  return readPublicOverride(data.key);
 });
export const getAdminAccess = createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).handler(async({context})=>{
 const {data,error}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});
 if(error) throw new Error('تعذر التحقق من صلاحية الحساب');
 return {allowed: data===true};
});
export const saveContentOverride = createServerFn({method:'POST'}).middleware([requireSupabaseAuth])
 .inputValidator(saveContentSchema).handler(async({data,context})=>{
 const {data:admin,error:roleError}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});
 if(roleError || !admin) throw new Error('هذا الحساب لا يملك صلاحية تعديل المحتوى');
 const {error}=await context.supabase.from('content_overrides').upsert({content_key:data.key,data:JSON.parse(JSON.stringify(data.data))});
 if(error) throw new Error('تعذر حفظ المحتوى، حاول مجدداً');
 return {saved:true};
});
export const getContentRevisions = createServerFn({method:'GET'}).middleware([requireSupabaseAuth])
 .inputValidator(z.object({key:z.string()})).handler(async({data,context})=>{
 const {data:rows,error}=await context.supabase.from('content_revisions').select('id,data,created_at').eq('content_key',data.key).order('created_at',{ascending:false}).limit(10);
 if(error) throw new Error('تعذر تحميل النسخ السابقة');
 return (rows??[]).map(r=>({...r,data:overrideSchema.parse(r.data)}));
});
