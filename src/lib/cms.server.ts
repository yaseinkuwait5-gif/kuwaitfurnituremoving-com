import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { overrideSchema } from "./cms";

const memoryCache = new Map<string, { data: any; expiry: number }>();
const CACHE_TTL_MS = 10 * 60 * 1000;

export async function readPublicOverride(key: string, fallback: any = null) {
  const cached = memoryCache.get(key);
  if (cached && Date.now() < cached.expiry) {
    return cached.data;
  }

  try {
    const url = process.env["SUPABASE_URL"] || process.env["VITE_SUPABASE_URL"];
    const apiKey = process.env["SUPABASE_PUBLISHABLE_KEY"] || process.env["VITE_SUPABASE_PUBLISHABLE_KEY"];

    const client = createClient<Database>(url, apiKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) => {
          const headers = new Headers(init?.headers);
          if (headers.get("Authorization") === `Bearer ${apiKey}`) headers.delete("Authorization");
          headers.set("apikey", apiKey);
          return fetch(input, { ...init, headers });
        },
      },
    });

    const { data, error } = await client
      .from("content_overrides")
      .select("data")
      .eq("content_key", key)
      .maybeSingle();

    const parsed = overrideSchema.parse(data.data);
    memoryCache.set(key, { data: parsed, expiry: Date.now() + CACHE_TTL_MS });
    return parsed;
  } catch {
    return fallback;
  }
}
