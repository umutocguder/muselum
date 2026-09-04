import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(istek: NextRequest) {
  let yanit = NextResponse.next({ request: istek });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anahtar =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anahtar) {
    return yanit;
  }

  const supabase = createServerClient(url, anahtar, {
    cookies: {
      getAll: () => istek.cookies.getAll(),
      setAll: (cerezler) => {
        for (const { name, value } of cerezler) {
          istek.cookies.set(name, value);
        }
        yanit = NextResponse.next({ request: istek });
        for (const { name, value, options } of cerezler) {
          yanit.cookies.set(name, value, options);
        }
      },
    },
  });

  await supabase.auth.getUser();
  return yanit;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|webp)$).*)"],
};
