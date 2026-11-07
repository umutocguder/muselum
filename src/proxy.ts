import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(istek: NextRequest) {
  if (
    process.env.ERISIME_KAPALI === "true" ||
    process.env.MAINTENANCE_MODE === "true"
  ) {
    if (istek.nextUrl.pathname.startsWith("/api/")) {
      return NextResponse.json(
        { error: "11 Muselum geçici olarak bakımdadır ve erişime kapalıdır." },
        { status: 503 },
      );
    }

    return new NextResponse(
      `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>11 Muselum - Bakım Çalışması</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background-color: #09090b; color: #f4f4f5; display: flex; height: 100vh; align-items: center; justify-content: center; margin: 0; padding: 1rem; box-sizing: border-box; text-align: center; }
    .box { max-width: 440px; width: 100%; padding: 2.5rem 2rem; border: 1px solid #27272a; border-radius: 1.25rem; background-color: #18181b; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.5); }
    .icon { font-size: 2.5rem; margin-bottom: 1rem; }
    h1 { font-size: 1.35rem; font-weight: 700; margin: 0 0 0.75rem 0; tracking-tight: -0.025em; }
    p { color: #a1a1aa; font-size: 0.925rem; line-height: 1.6; margin: 0; }
  </style>
</head>
<body>
  <div class="box">
    <div class="icon">⚖️</div>
    <h1>11 Muselum Erişime Kapalıdır</h1>
    <p>Sistemde yürütülen bakım ve güncelleme çalışmaları nedeniyle platform geçici olarak hizmete kapatılmıştır.</p>
  </div>
</body>
</html>`,
      {
        status: 503,
        headers: { "Content-Type": "text/html; charset=utf-8" },
      },
    );
  }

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
