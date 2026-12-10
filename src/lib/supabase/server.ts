import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { supabaseKey, supabaseUrl } from "./env";

// Klien Supabase untuk Server Components, Route Handlers, dan Server Actions.
// Buat baru di setiap request; jangan dibagi antar-request.
export async function createClient() {
  // cookies() dipanggil dulu supaya halaman selalu dirender per request.
  const cookieStore = await cookies();

  if (!supabaseUrl || !supabaseKey) return null;

  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Dipanggil dari Server Component yang tidak boleh menulis cookie.
          // Aman diabaikan karena src/proxy.ts yang memperbarui sesi.
        }
      },
    },
  });
}
