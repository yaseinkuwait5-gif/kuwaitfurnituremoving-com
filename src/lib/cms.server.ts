import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { overrideSchema } from './cms';

export async function readPublicOverride(key: string, fallback: any = null) {
  try {
    const url = process.env['SUPABASE_URL'] || process.env['VITE_SUPABASE_URL'];
    const apiKey = process.env['SUPABASE_PUBLISHABLE_KEY'] || process.env['VITE_SUPABASE_PUBLISHABLE_KEY'];
    if (!url || !apiKey) return fallback;

    const client = createClient<Database>(url, apiKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) => {
          const headers = new Headers(init?.headers);
          if (headers.get('Authorization') === `Bearer ${apiKey}`) headers.delete('Authorization');
          headers.set('apikey', apiKey);
          return fetch(input, { ...init, headers });
        },
      },
    });

    const { data, error } = await client
      .from('content_overrides')
      .select('data')
      .eq('content_key', key)
      .maybeSingle();

    if (error || !data) return fallback;
    return overrideSchema.parse(data.data);
  } catch {
    return fallback;
  }
}
