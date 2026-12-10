import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Compass,
  Lightbulb,
  MessageCircle,
  MoveUpRight,
  Sparkles,
  UsersRound,
} from "lucide-react";

const pillars = [
  {
    number: "01",
    icon: UsersRound,
    title: "Direktori & Pemetaan Talenta",
    description:
      "Kenali potensi, pengalaman, dan keahlian talenta dari berbagai kota di Indonesia Timur. Temukan rekan kolaborasi yang tepat.",
    label: "Temukan talenta",
    href: "/direktori",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Kurikulum Berbasis Proyek",
    description:
      "Belajar hal yang relevan lewat pengalaman nyata. Bangun solusi, portofolio, dan kompetensi yang dibutuhkan bersama.",
    label: "Jelajahi kurikulum",
    href: "#kurikulum",
  },
  {
    number: "03",
    icon: MessageCircle,
    title: "Mentoring & Diskusi Terarah",
    description:
      "Tumbuh bersama mentor dan komunitas yang saling mendukung, berbagi perspektif, serta membuka ruang untuk bertanya.",
    label: "Gabung diskusi",
    href: "#forum",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <header className="relative z-10 border-b border-teal-950/10 bg-[#f7faf9]/90">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" className="flex items-center gap-2.5" aria-label="asatimur.id beranda">
            <span className="flex size-9 items-center justify-center rounded-xl bg-teal-900 text-amber-300">
              <Compass size={21} strokeWidth={2.2} />
            </span>
            <span className="text-xl font-extrabold tracking-tight text-teal-950">
              asa<span className="text-amber-600">timur</span>
              <span className="text-teal-700">.id</span>
            </span>
          </Link>
          <div className="hidden items-center gap-9 text-sm font-medium text-teal-950/75 md:flex">
            <Link className="transition hover:text-amber-700" href="/direktori">
              Direktori
            </Link>
            <Link className="transition hover:text-amber-700" href="#kurikulum">
              Kurikulum
            </Link>
            <Link className="transition hover:text-amber-700" href="#forum">
              Forum
            </Link>
          </div>
          <Link
            href="/direktori"
            className="inline-flex items-center gap-2 rounded-full bg-teal-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
          >
            Jelajahi komunitas <ArrowRight size={16} />
          </Link>
        </nav>
      </header>

      <section className="relative isolate">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_74%_36%,rgba(246,196,81,0.2),transparent_30%),linear-gradient(180deg,#f7faf9_0%,#edf5f2_100%)]" />
        <div className="mx-auto grid min-h-[610px] max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-24">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-900/10 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-teal-800">
              <Sparkles size={14} className="text-amber-600" />
              Ruang tumbuh Indonesia Timur
            </div>
            <h1 className="text-5xl leading-[1.07] font-semibold tracking-[-0.055em] text-teal-950 sm:text-6xl lg:text-[4.35rem]">
              Masa depan
              <br />
              tumbuh <span className="font-serif text-amber-600 italic">dari timur.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-teal-950/70">
              Ekosistem kolaborasi dan pengembangan SDM Indonesia Timur. Temukan
              talenta, belajar lewat proyek nyata, dan bertumbuh bersama komunitas.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/direktori"
                className="group inline-flex items-center gap-3 rounded-full bg-teal-900 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-950/10 transition hover:-translate-y-0.5 hover:bg-teal-800"
              >
                Temukan ruangmu
                <MoveUpRight size={17} className="text-amber-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="#pilar"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-teal-900 transition hover:text-amber-700"
              >
                Kenali asatimur.id <ArrowDown size={16} />
              </Link>
            </div>
            <div className="mt-14 flex items-center gap-4 border-t border-teal-950/10 pt-6">
              <div className="flex -space-x-2">
                {["M", "K", "A", "P"].map((initial, index) => (
                  <span
                    key={initial}
                    className={`flex size-9 items-center justify-center rounded-full border-2 border-[#f1f7f4] text-xs font-bold text-white ${
                      ["bg-teal-700", "bg-amber-600", "bg-cyan-800", "bg-emerald-700"][index]
                    }`}
                  >
                    {initial}
                  </span>
                ))}
              </div>
              <p className="text-sm text-teal-950/65">
                <span className="font-bold text-teal-950">Satu komunitas</span> untuk
                tumbuh melampaui batas.
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[550px]">
            <div className="absolute -right-4 -top-5 size-28 rounded-full border border-amber-500/30" />
            <div className="absolute -bottom-7 -left-7 size-32 rounded-full bg-teal-800/5" />
            <div className="relative rounded-[2rem] border border-white/80 bg-white/65 p-4 shadow-[0_35px_90px_-40px_rgba(13,77,70,0.36)] backdrop-blur">
              <div className="relative flex min-h-[390px] flex-col justify-between overflow-hidden rounded-[1.5rem] bg-teal-950 p-7 text-white sm:min-h-[430px] sm:p-9">
                <div className="absolute -right-16 top-6 size-64 rounded-full border border-white/10" />
                <div className="absolute -right-7 top-16 size-44 rounded-full border border-amber-300/30" />
                <div className="absolute -bottom-28 -left-20 size-80 rounded-full bg-teal-800/70" />
                <div className="relative flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.2em] text-teal-100/70">
                    KOLABORASI LOKAL
                  </span>
                  <span className="flex size-10 items-center justify-center rounded-full border border-white/20 text-amber-300">
                    <Compass size={20} />
                  </span>
                </div>
                <div className="relative mt-20">
                  <p className="mb-4 text-sm text-amber-300">Dari beragam potensi,</p>
                  <p className="max-w-sm text-4xl leading-tight font-medium tracking-tight sm:text-5xl">
                    lahir dampak
                    <br />
                    <span className="font-serif text-amber-300 italic">yang lebih besar.</span>
                  </p>
                </div>
                <div className="relative mt-14 flex items-end justify-between border-t border-white/15 pt-5">
                  <div>
                    <p className="text-xs text-teal-100/60">Berakar di timur</p>
                    <p className="mt-1 text-sm font-semibold">Terhubung untuk Indonesia</p>
                  </div>
                  <span className="flex size-11 items-center justify-center rounded-full bg-amber-300 text-teal-950">
                    <ArrowDown size={19} />
                  </span>
                </div>
              </div>
            </div>
            <div className="absolute -left-7 top-[36%] hidden rounded-2xl border border-teal-950/5 bg-white px-4 py-3 shadow-xl shadow-teal-950/10 sm:block">
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <Sparkles size={18} />
                </span>
                <div>
                  <p className="text-xs font-bold text-teal-950">Potensi lokal</p>
                  <p className="text-[11px] text-teal-950/55">Dampak untuk semua</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pilar" className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-28">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs font-bold tracking-[0.2em] text-amber-700 uppercase">
              Cara kami bertumbuh
            </p>
            <h2 className="max-w-2xl text-3xl leading-tight font-semibold tracking-[-0.04em] text-teal-950 sm:text-4xl">
              Tiga pilar untuk membuka lebih banyak kemungkinan.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-teal-950/65">
            Setiap orang punya potensi. Kami hadir untuk menghubungkan, menguatkan,
            dan merawatnya bersama.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {pillars.map(({ number, icon: Icon, title, description, label, href }) => (
            <Link
              key={number}
              id={number === "02" ? "kurikulum" : number === "03" ? "forum" : undefined}
              href={href}
              className="group flex min-h-[300px] flex-col rounded-3xl border border-teal-950/8 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-teal-800/20 hover:shadow-xl hover:shadow-teal-950/5 sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-[0.16em] text-teal-950/35">{number}</span>
                <span className="flex size-11 items-center justify-center rounded-2xl bg-[#eaf3ef] text-teal-800 transition group-hover:bg-amber-100 group-hover:text-amber-800">
                  <Icon size={21} />
                </span>
              </div>
              <h3 className="mt-8 text-xl font-semibold tracking-tight text-teal-950">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-teal-950/65">{description}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-teal-800">
                {label}
                <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-teal-950/5 bg-[#edf5f2]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-14 md:flex-row md:items-center lg:px-10">
          <div>
            <p className="text-2xl font-semibold tracking-tight text-teal-950">
              Potensi besar dimulai dari ruang yang tepat.
            </p>
            <p className="mt-2 text-sm text-teal-950/65">
              Mari saling menemukan dan membangun masa depan bersama.
            </p>
          </div>
          <Link
            href="/direktori"
            className="inline-flex items-center gap-2 rounded-full border border-teal-900/20 bg-white px-5 py-3 text-sm font-semibold text-teal-900 transition hover:border-teal-900 hover:bg-teal-900 hover:text-white"
          >
            Lihat direktori talenta <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <footer className="bg-teal-950 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 py-10 sm:flex-row sm:items-center lg:px-10">
          <Link href="/" className="flex items-center gap-2.5" aria-label="asatimur.id">
            <span className="flex size-9 items-center justify-center rounded-xl bg-white/10 text-amber-300">
              <Compass size={20} />
            </span>
            <span className="text-lg font-extrabold tracking-tight">
              asatimur<span className="text-amber-300">.id</span>
            </span>
          </Link>
          <p className="text-sm text-white/55">
            Ruang komunitas pengembangan SDM Indonesia Timur.
          </p>
          <p className="text-xs text-white/45">© 2026 asatimur.id. Bertumbuh bersama.</p>
        </div>
      </footer>
    </main>
  );
}
