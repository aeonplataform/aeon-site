import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/** Renova a sessão do Supabase e barra o acesso ao painel sem login. A autorização real é feita no servidor e no RLS. */
export async function proxy(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const path = request.nextUrl.pathname;
  const isPublicAdmin = path.startsWith("/admin/login") || path.startsWith("/admin/auth") || path.startsWith("/admin/redefinir-senha");

  if (!url || !key) {
    if (isPublicAdmin) return NextResponse.next();
    return NextResponse.redirect(new URL("/admin/login?erro=config", request.url));
  }

  let response = NextResponse.next({ request });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user && !isPublicAdmin) {
    const login = new URL("/admin/login", request.url);
    if (path !== "/admin") login.searchParams.set("voltar", path);
    return NextResponse.redirect(login);
  }
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export const config = {
  matcher: ["/admin/:path*", "/admin"],
};
