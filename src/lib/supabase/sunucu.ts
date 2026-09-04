import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

/** İstek sahibinin oturumuyla çalışan istemci (RLS geçerli). */
export async function sunucuIstemcisi() {
  const kavanoz = await cookies();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const anahtar =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "";

  return createServerClient(url, anahtar, {
    cookies: {
      getAll: () => kavanoz.getAll(),
      setAll: (cerezler) => {
        try {
          for (const { name, value, options } of cerezler) {
            kavanoz.set(name, value, options);
          }
        } catch {
          // Sunucu bileşeninden çağrıldığında yazma engellenir; middleware yeniler.
        }
      },
    },
  });
}

/**
 * RLS'i aşan yönetici istemcisi. Yalnızca webhook gibi sunucu tarafı
 * akışlarda kullanılır; service role anahtarı tarayıcıya asla gitmez.
 */
export function yoneticiIstemcisi() {
  const anahtar = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!anahtar) {
    throw new Error(
      "SUPABASE_SERVICE_ROLE_KEY tanımlı değil; abonelik güncellenemez.",
    );
  }
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, anahtar, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
