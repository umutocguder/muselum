import { createBrowserClient } from "@supabase/ssr";

export function tarayiciIstemcisi() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const anahtar =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "";

  return createBrowserClient(url, anahtar);
}
