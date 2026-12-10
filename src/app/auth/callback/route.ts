import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

// Tujuan redirect setelah login lewat email (magic link) atau OAuth.
// Daftarkan https://ruang.asatimur.id/auth/callback di Redirect URLs Supabase.
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const nextParam = searchParams.get("next") ?? "/";
  // Hanya izinkan path di situs ini, bukan alamat luar.
  const next = nextParam.startsWith("/") && !nextParam.startsWith("//") ? nextParam : "/";

  if (code) {
    const supabase = await createClient();
    if (supabase) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error) return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}/?auth_error=1`);
}
