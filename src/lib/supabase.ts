import { createClient } from "@supabase/supabase-js";

export type TalentProfile = {
  id: string;
  full_name: string;
  domicile_city: string;
  province: string;
  role: "member" | "mentor" | "admin";
  skills: string[];
  bio: string | null;
  portfolio_url: string | null;
  is_available_for_mentoring: boolean;
  created_at: string;
};

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;
