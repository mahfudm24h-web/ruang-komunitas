import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import type { TalentProfile } from "@/lib/types";
import DirektoriView from "./DirektoriView";

export const metadata: Metadata = {
  title: "Direktori Talenta — asatimur.id",
  description: "Jelajahi talenta Indonesia Timur berdasarkan keahlian dan domisili.",
};

const sampleProfiles: TalentProfile[] = [
  {
    id: "sample-makassar",
    full_name: "Andi Nurhaliza",
    domicile_city: "Makassar",
    province: "Sulawesi Selatan",
    role: "member",
    skills: ["UI/UX Design", "Figma", "Riset Pengguna"],
    bio: "Merancang pengalaman digital yang mudah digunakan dan dekat dengan kebutuhan masyarakat.",
    portfolio_url: null,
    is_available_for_mentoring: false,
    created_at: "2025-01-01T00:00:00.000Z",
  },
  {
    id: "sample-kendari",
    full_name: "Rizal Ramadhan",
    domicile_city: "Kendari",
    province: "Sulawesi Tenggara",
    role: "mentor",
    skills: ["Pengembangan Web", "React", "JavaScript"],
    bio: "Pengembang web yang senang berbagi pengetahuan dan mendampingi talenta pemula.",
    portfolio_url: null,
    is_available_for_mentoring: true,
    created_at: "2025-01-01T00:00:00.000Z",
  },
  {
    id: "sample-kupang",
    full_name: "Maria B. Leki",
    domicile_city: "Kupang",
    province: "Nusa Tenggara Timur",
    role: "member",
    skills: ["Manajemen Proyek", "Komunikasi", "Riset"],
    bio: "Menghubungkan ide, tim, dan potensi lokal menjadi proyek yang berdampak.",
    portfolio_url: null,
    is_available_for_mentoring: false,
    created_at: "2025-01-01T00:00:00.000Z",
  },
  {
    id: "sample-ambon",
    full_name: "Steven Wattimena",
    domicile_city: "Ambon",
    province: "Maluku",
    role: "mentor",
    skills: ["Data Analitik", "Python", "Visualisasi Data"],
    bio: "Membantu tim mengambil keputusan lebih baik dengan data yang mudah dipahami.",
    portfolio_url: null,
    is_available_for_mentoring: true,
    created_at: "2025-01-01T00:00:00.000Z",
  },
];

async function getProfiles(): Promise<TalentProfile[] | null> {
  const supabase = await createClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("profiles")
    .select(
      "id, full_name, domicile_city, province, role, skills, bio, portfolio_url, is_available_for_mentoring, created_at",
    )
    .order("created_at", { ascending: false });

  if (error) {
    console.warn("Tidak dapat memuat direktori Supabase; menggunakan data contoh.", error);
    return null;
  }

  return (data as TalentProfile[]) ?? null;
}

// Data diambil di server setiap kali halaman dibuka, jadi profil baru
// langsung tampil tanpa perlu build ulang.
export default async function DirektoriPage() {
  const profiles = await getProfiles();
  const hasData = Boolean(profiles?.length);

  return <DirektoriView profiles={hasData ? profiles! : sampleProfiles} isSample={!hasData} />;
}
