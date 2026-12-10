"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MapPin, Search, Sparkles, UsersRound } from "lucide-react";
import { supabase, type TalentProfile } from "@/lib/supabase";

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

const provinces = [
  "Gorontalo",
  "Maluku",
  "Maluku Utara",
  "Nusa Tenggara Barat",
  "Nusa Tenggara Timur",
  "Papua",
  "Papua Barat",
  "Papua Barat Daya",
  "Papua Pegunungan",
  "Papua Selatan",
  "Papua Tengah",
  "Sulawesi Barat",
  "Sulawesi Selatan",
  "Sulawesi Tengah",
  "Sulawesi Tenggara",
  "Sulawesi Utara",
];

export default function DirektoriPage() {
  const [profiles, setProfiles] = useState<TalentProfile[]>(sampleProfiles);
  const [search, setSearch] = useState("");
  const [province, setProvince] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadProfiles() {
      if (!supabase) {
        setIsLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select(
          "id, full_name, domicile_city, province, role, skills, bio, portfolio_url, is_available_for_mentoring, created_at",
        )
        .order("created_at", { ascending: false });

      if (!isMounted) return;

      if (error) {
        console.warn("Tidak dapat memuat direktori Supabase; menggunakan data contoh.", error);
      } else if (data?.length) {
        setProfiles(data as TalentProfile[]);
      }

      setIsLoading(false);
    }

    void loadProfiles();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProfiles = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("id");
    return profiles.filter((profile) => {
      const matchesQuery =
        !query ||
        [profile.full_name, profile.domicile_city, ...profile.skills]
          .join(" ")
          .toLocaleLowerCase("id")
          .includes(query);
      const matchesProvince = !province || profile.province === province;
      return matchesQuery && matchesProvince;
    });
  }, [profiles, province, search]);

  return (
    <main className="min-h-screen bg-[#f7faf9]">
      <header className="border-b border-teal-950/10 bg-white/80">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" className="text-lg font-extrabold tracking-tight text-teal-950">
            asa<span className="text-amber-600">timur</span>
            <span className="text-teal-700">.id</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-teal-900 transition hover:text-amber-700"
          >
            <ArrowLeft size={16} /> Kembali ke beranda
          </Link>
        </nav>
      </header>

      <section className="border-b border-teal-950/5 bg-[radial-gradient(ellipse_at_88%_20%,rgba(246,196,81,0.18),transparent_35%),linear-gradient(180deg,#edf5f2_0%,#f7faf9_100%)]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-teal-800 uppercase">
              <UsersRound size={15} className="text-amber-600" />
              Direktori komunitas
            </div>
            <h1 className="text-4xl leading-tight font-semibold tracking-[-0.045em] text-teal-950 sm:text-5xl">
              Temukan talenta,
              <br />
              <span className="font-serif text-amber-600 italic">buka kemungkinan.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-teal-950/65">
              Jelajahi talenta Indonesia Timur berdasarkan keahlian dan domisili.
              Setiap koneksi bisa menjadi awal kolaborasi yang bermakna.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-16">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-teal-950">Peta talenta</p>
            <p className="mt-1 text-sm text-teal-950/55">
              {filteredProfiles.length} talenta ditemukan
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-teal-950/50">
            <Sparkles size={14} className="text-amber-600" />
            Terhubung dari berbagai penjuru timur
          </div>
        </div>

        <div className="grid gap-3 rounded-2xl border border-teal-950/8 bg-white p-3 shadow-sm sm:grid-cols-[1fr_260px] sm:p-4">
          <label className="flex items-center gap-3 rounded-xl border border-teal-950/10 px-4 py-3 focus-within:border-teal-700">
            <Search size={18} className="shrink-0 text-teal-800/55" />
            <span className="sr-only">Cari nama, kota domisili, atau keahlian</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari nama, kota, atau keahlian..."
              className="w-full bg-transparent text-sm text-teal-950 outline-none placeholder:text-teal-950/40"
            />
          </label>
          <label className="flex items-center gap-2 rounded-xl border border-teal-950/10 px-4 py-3">
            <MapPin size={17} className="shrink-0 text-teal-800/55" />
            <span className="sr-only">Filter berdasarkan provinsi</span>
            <select
              value={province}
              onChange={(event) => setProvince(event.target.value)}
              className="w-full appearance-none bg-transparent text-sm text-teal-950 outline-none"
            >
              <option value="">Semua provinsi</option>
              {provinces.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>

        {isLoading ? (
          <p className="py-16 text-center text-sm text-teal-950/60">Memuat direktori talenta...</p>
        ) : filteredProfiles.length ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProfiles.map((profile) => (
              <article
                key={profile.id}
                className="flex min-h-[270px] flex-col rounded-2xl border border-teal-950/8 bg-white p-6 transition hover:-translate-y-0.5 hover:border-teal-800/20 hover:shadow-lg hover:shadow-teal-950/5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-teal-900 text-lg font-bold text-amber-200">
                    {profile.full_name.charAt(0).toLocaleUpperCase("id")}
                  </div>
                  {profile.is_available_for_mentoring && (
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-semibold text-amber-900">
                      Terbuka untuk mentoring
                    </span>
                  )}
                </div>
                <h2 className="mt-5 text-lg font-semibold text-teal-950">{profile.full_name}</h2>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-teal-950/55">
                  <MapPin size={13} /> {profile.domicile_city}, {profile.province}
                </p>
                <p className="mt-4 line-clamp-2 text-sm leading-5 text-teal-950/65">
                  {profile.bio || "Talenta yang siap berkolaborasi dan bertumbuh bersama komunitas."}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {profile.skills.slice(0, 4).map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-[#edf5f2] px-3 py-1.5 text-[11px] font-medium text-teal-900"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                {profile.portfolio_url && (
                  <a
                    href={profile.portfolio_url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-teal-800 hover:text-amber-700"
                  >
                    Lihat portofolio <ArrowUpRight size={14} />
                  </a>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-teal-950/15 bg-white/60 px-6 py-16 text-center">
            <p className="font-semibold text-teal-950">Belum ada talenta yang cocok.</p>
            <p className="mt-2 text-sm text-teal-950/60">
              Coba kata kunci atau provinsi yang berbeda.
            </p>
          </div>
        )}
      </section>

      <footer className="mt-8 bg-teal-950">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-8 text-sm text-white/65 sm:flex-row sm:items-center lg:px-10">
          <Link href="/" className="font-bold text-white">
            asatimur<span className="text-amber-300">.id</span>
          </Link>
          <p>Ruang komunitas pengembangan SDM Indonesia Timur.</p>
          <p className="text-xs">© 2026 asatimur.id</p>
        </div>
      </footer>
    </main>
  );
}
