import { useState } from "react";
import {
  Mountain, Anchor, Zap, Users, Dumbbell,
  ChevronDown, Star, MapPin, Phone, Mail,
  Shield, Clock, Heart, Trophy, ArrowRight,
} from "lucide-react";

/* ── Data ──────────────────────────────────────────────────────── */
const navLinks = [
  ["#activitati", "Activități"],
  ["#recenzii",   "Recenzii"],
  ["#contact",    "Contact"],
];

const activities = [
  {
    Icon: Mountain, color: "#3d7a52",
    title: "Boulder",        badge: "Fără coardă",
    desc: "Trasee fără coardă până la 4,5 m înălțime. Perfect pentru orice nivel — de la prima dată la perete până la concursuri.",
  },
  {
    Icon: Anchor, color: "#2d6fa3",
    title: "Escaladă cu Coardă", badge: "Top-rope & Lead",
    desc: "Pereți de până la 8 m cu asigurare top-rope și lead. Testează-ți limitele în siguranță deplină.",
  },
  {
    Icon: Zap, color: "#c4763a",
    title: "Ninja Warrior",  badge: "Adrenalină",
    desc: "Parcursuri de obstacole cu rigle, inele și bare. Adrenalină garantată pentru toate vârstele.",
  },
  {
    Icon: Users, color: "#c9a227",
    title: "Copii & Familie", badge: "Vârste 5+",
    desc: "Panouri speciale pentru copii, club de vacanță și competiții. Distracție sigură pentru cei mici.",
  },
  {
    Icon: Dumbbell, color: "#8b4f35",
    title: "CrossFit & Fitness", badge: "Etaj separat",
    desc: "Sală de antrenament separată la etaj, cursuri CrossFit și echipamente fitness complete.",
  },
];

const whyUs = [
  {
    Icon: Shield, n: "01",
    title: "Siguranță certificată",
    desc: "Trasee inspectate și certificate. Echipamente de top-rope și lead conform standardelor europene.",
  },
  {
    Icon: Trophy, n: "02",
    title: "5+ activități",
    desc: "De la boulder la CrossFit, totul sub același acoperiș. Nu ai nevoie de altă sală.",
  },
  {
    Icon: Heart, n: "03",
    title: "Comunitate vie",
    desc: "O comunitate prietenoasă de cățărători pasionați. Evenimentele și competițiile noastre unesc oamenii.",
  },
  {
    Icon: Clock, n: "04",
    title: "Est. 2019",
    desc: "Cel mai vechi panou de cățărat din Sibiu. Cunoaștem comunitatea, cunoaștem traseele.",
  },
];

const reviews = [
  {
    text: "Am venit fără nicio experiență și instructorii au fost extraordinari. M-au ghidat pas cu pas, iar acum vin de trei ori pe săptămână.",
    author: "Andrei M.", role: "Cățărător începător", rating: 5,
  },
  {
    text: "Cel mai bun loc pentru weekendul cu familia. Fetița mea de 7 ani adoră sectorul copii și nu vrea să mai plecăm niciodată.",
    author: "Maria P.", role: "Mamă a doi copii", rating: 5,
  },
  {
    text: "Antrenez la Ozaki de doi ani. Varietatea traseelor și atmosfera din sală mă țin mereu motivat. Staff-ul e de excepție.",
    author: "Radu S.", role: "Cățărător avansat", rating: 5,
  },
];

const faqs = [
  {
    q: "Ce nivel de experiență este necesar?",
    a: "Niciun nivel! Avem trasee pentru absolut toți — de la primii pași pe perete până la competitori experimentați. Personalul nostru te va ghida la prima vizită.",
  },
  {
    q: "Pot aduce copiii la Ozaki Arena?",
    a: "Da, cu plăcere! Avem panouri speciale pentru copii de la 5 ani în sus, permanent supravegheate. Organizăm club de vacanță și activități pentru grupuri de copii.",
  },
  {
    q: "Trebuie să rezerv înainte să vin?",
    a: "Nu este necesară rezervarea pentru intrarea normală. Poți veni oricând în program: Luni–Vineri 16:00–22:00. Pentru cursuri sau grupuri, recomandăm rezervarea prin telefon.",
  },
  {
    q: "Ce echipament trebuie să aduc?",
    a: "Pentru boulder — nimic special, vino în haine comode. Papucii de cățărat și magneziul pot fi închiriate sau cumpărate la recepție. Pentru escaladă cu coardă furnizăm tot echipamentul.",
  },
  {
    q: "Oferiți cursuri de inițiere?",
    a: "Da! Organizăm periodic cursuri de inițiere pentru boulder și escaladă cu coardă, conduse de instructori certificați. Contactează-ne pentru program și disponibilitate.",
  },
];

const schedule = [
  { day: "Luni – Vineri", hours: "16:00 – 22:00", closed: false },
  { day: "Sâmbătă",       hours: "Închis",          closed: true  },
  { day: "Duminică",      hours: "Închis",          closed: true  },
];

const TICKER = Array(3).fill(
  ["BOULDER", "ESCALADĂ", "NINJA WARRIOR", "CROSSFIT", "COPII & FAMILIE"]
).flat();

/* ── Component ─────────────────────────────────────────────────── */
export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* ══════════════ HEADER ══════════════ */}
      <header className="sticky top-0 z-50 border-b border-concrete-700/50 bg-concrete-950/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1400px] items-center gap-8 px-6 h-16">

          {/* Logo */}
          <a href="#" className="flex items-center gap-3 shrink-0">
            <div className="relative grid h-9 w-9 place-items-center rounded-tile border border-toxic-500 bg-concrete-900 font-display text-xl leading-none text-toxic-400 shadow-glow-sm transition hover:shadow-glow">
              O
              <span className="absolute bottom-0 right-0.5 font-mono text-[7px] text-toxic-500">8</span>
            </div>
            <span className="font-cond text-base font-bold uppercase tracking-[0.18em] text-concrete-50 select-none">
              Ozaki Arena
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10 mx-auto">
            {navLinks.map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="font-mono text-[11px] uppercase tracking-widest text-concrete-300 transition-colors hover:text-toxic-400"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a
            href="#contact"
            className="ml-auto hidden md:inline-flex items-center gap-2 rounded-full bg-toxic-500 px-5 py-2 font-cond text-sm font-bold uppercase tracking-widest text-concrete-950 shadow-glow-sm transition hover:bg-toxic-400 btn-toxic"
          >
            Contactează-ne
          </a>

          {/* Mobile hamburger */}
          <button
            className="ml-auto md:hidden p-1 text-concrete-300"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Meniu"
          >
            <div className="space-y-1.5">
              <span className={`block h-0.5 w-6 bg-current transition-all origin-center ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-0.5 w-6 bg-current transition-opacity ${mobileOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-6 bg-current transition-all origin-center ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>

        {/* Mobile nav drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-concrete-700/50 bg-concrete-950 px-6 py-5 space-y-4">
            {navLinks.map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="block font-mono text-xs uppercase tracking-widest text-concrete-300 hover:text-toxic-400 transition-colors"
              >
                {label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="block mt-2 text-center rounded-full bg-toxic-500 px-5 py-2.5 font-cond text-sm font-bold uppercase tracking-widest text-concrete-950"
            >
              Contactează-ne
            </a>
          </div>
        )}
      </header>

      {/* ══════════════ HERO ══════════════ */}
      <section className="relative concrete-tex border-b border-concrete-700 overflow-hidden" style={{ minHeight: "calc(100vh - 64px)" }}>

        {/* Watermark wordmark */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-end overflow-hidden select-none" aria-hidden="true">
          <span
            className="font-display uppercase leading-none"
            style={{ fontSize: "22vw", color: "rgba(136,199,10,0.025)", letterSpacing: "-0.04em" }}
          >
            OZAKI
          </span>
        </div>

        <div className="relative z-10 mx-auto grid max-w-[1400px] lg:grid-cols-[1fr_400px] items-center gap-12 px-6 py-24">

          {/* Left: headline */}
          <div>
            <div className="mb-6 flex items-center gap-3 hero-animate-1">
              <span className="h-px w-10 bg-toxic-500" />
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-toxic-500">
                Sibiu · Est. 2019 · Strada Raului 30
              </span>
            </div>

            <h1
              className="font-display uppercase leading-[0.88] text-concrete-50 hero-animate-1"
              style={{ fontSize: "clamp(3.5rem, 9vw, 8.5rem)" }}
            >
              Urcă.<br />
              Explorează.<br />
              <span className="text-toxic-400">Cucerești.</span>
            </h1>

            <p className="mt-8 max-w-lg font-sans text-lg leading-relaxed text-concrete-200 hero-animate-2">
              Sala de escaladă din Sibiu — boulder, coardă, Ninja Warrior și
              activități pentru copii și adulți. Înscrie-te azi.
            </p>

            <div className="mt-10 flex flex-wrap gap-4 hero-animate-3">
              <a href="#contact">
                <button className="inline-flex items-center gap-2.5 rounded-full bg-toxic-500 px-7 py-3.5 font-cond text-sm font-bold uppercase tracking-widest text-concrete-950 shadow-glow transition hover:bg-toxic-400 btn-toxic">
                  Vezi Programul
                  <ArrowRight size={14} strokeWidth={2.5} />
                </button>
              </a>
              <a href="#contact">
                <button className="inline-flex items-center gap-2 rounded-full border border-concrete-600 px-7 py-3.5 font-cond text-sm font-bold uppercase tracking-widest text-concrete-100 transition hover:border-toxic-500 hover:text-toxic-400">
                  Contactează-ne
                </button>
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-2 hero-animate-3">
              {["Lun–Vin: 16:00–22:00", "+40 771 551 099", "Fără rezervare"].map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center rounded-full border border-concrete-700 bg-concrete-900/60 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-concrete-400"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Right: O8 tile */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative">
              <div className="oxy-glow pointer-events-none absolute inset-0 -m-12" />
              <div className="relative h-80 w-80 overflow-hidden rounded-tile border border-concrete-600 bg-concrete-900 concrete-tex">
                <div className="oxy-glow absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                <div className="absolute left-4 top-3 font-display text-sm uppercase leading-tight text-toxic-500">
                  Raului<br />No.30
                </div>
                <div className="absolute right-4 top-3 font-display text-xl uppercase text-toxic-500">Sibiu</div>
                <div className="absolute inset-0 grid place-items-center">
                  <div className="relative font-display leading-none text-concrete-950" style={{ fontSize: "11rem" }}>
                    O
                    <span className="absolute -bottom-2 font-display text-5xl text-concrete-950" style={{ right: "-1.6rem" }}>8</span>
                  </div>
                </div>
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 font-display text-4xl uppercase text-concrete-950">Ozaki</div>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 font-display text-xl uppercase text-concrete-950">Arena</div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative z-10 border-t border-concrete-700/40 bg-concrete-950/60">
          <div className="mx-auto max-w-[1400px] grid grid-cols-2 md:grid-cols-4">
            {[
              { n: "2019", l: "An fondare" },
              { n: "5+",   l: "Activități" },
              { n: "8 m",  l: "Înălțime max" },
              { n: "∞",    l: "Trasee noi" },
            ].map((s, i, arr) => (
              <div key={s.l} className={`px-8 py-6 ${i < arr.length - 1 ? "border-r border-concrete-700/30" : ""}`}>
                <div className="font-display text-4xl leading-none text-concrete-50">{s.n}</div>
                <div className="mt-1.5 font-mono text-[9px] uppercase tracking-widest text-concrete-400">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ TICKER ══════════════ */}
      <div className="overflow-hidden bg-toxic-500 py-3" aria-hidden="true">
        <div className="ticker-track">
          {TICKER.map((item, i) => (
            <span key={i} className="px-6 font-display text-sm uppercase tracking-[0.2em] text-concrete-950 select-none">
              {item} <span className="opacity-30 pl-6">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ══════════════ WHY US ══════════════ */}
      <section className="bg-concrete-950 py-24">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="mb-16">
            <div className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-toxic-500">De ce Ozaki?</div>
            <h2
              className="font-display uppercase leading-[0.92] text-concrete-50"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
            >
              Un loc construit<br />
              <span className="text-concrete-400">pentru cățărători</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border border-concrete-700/40 rounded-tile overflow-hidden">
            {whyUs.map((item, i) => (
              <div
                key={item.n}
                className={`group relative p-8 bg-concrete-900 transition-colors hover:bg-concrete-800
                  ${i % 2 === 0 ? "sm:border-r" : ""} border-concrete-700/40
                  ${i < 2 ? "border-b sm:border-b" : ""}
                  lg:border-b-0 ${i < 3 ? "lg:border-r" : ""} border-concrete-700/40`}
              >
                <div
                  className="absolute top-4 right-4 font-display text-6xl leading-none select-none pointer-events-none"
                  style={{ color: "rgba(136,199,10,0.06)" }}
                  aria-hidden="true"
                >
                  {item.n}
                </div>
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-tile border border-concrete-700 bg-concrete-800 transition-colors group-hover:border-toxic-500/60">
                  <item.Icon size={20} className="text-toxic-500" strokeWidth={1.5} />
                </div>
                <h3 className="mb-3 font-display text-xl uppercase leading-tight text-concrete-50 transition-colors group-hover:text-toxic-400">
                  {item.title}
                </h3>
                <p className="font-sans text-sm leading-relaxed text-concrete-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ SERVICES ══════════════ */}
      <section id="activitati" className="bg-concrete-900 py-24">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="mb-16 grid gap-6 lg:grid-cols-[1fr_auto]">
            <div>
              <div className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-toxic-500">Ce facem</div>
              <h2
                className="font-display uppercase leading-[0.92] text-concrete-50"
                style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
              >
                Activități<br />pentru toți
              </h2>
            </div>
            <p className="max-w-sm self-end font-sans text-base leading-relaxed text-concrete-300">
              De la primii pași pe perete până la antrenamente de performanță.
            </p>
          </div>

          <div className="acid-rule opacity-20" />

          {activities.map((a, i) => (
            <div
              key={a.title}
              className="activity-row group relative flex items-center gap-6 border-b border-concrete-700/40 py-7 pl-4 pr-4 hover:bg-concrete-800/40 cursor-default"
              style={{ "--ac": a.color }}
            >
              <span className="shrink-0 w-10 font-mono text-xs uppercase tracking-widest text-concrete-500">
                0{i + 1}
              </span>
              <a.Icon
                size={26}
                className="hidden sm:block shrink-0 text-concrete-500 transition-colors group-hover:text-toxic-500"
                strokeWidth={1.5}
              />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-3 mb-1.5">
                  <h3
                    className="font-display uppercase leading-none text-concrete-50 transition-colors group-hover:text-toxic-400"
                    style={{ fontSize: "clamp(1.4rem, 2.5vw, 2.4rem)" }}
                  >
                    {a.title}
                  </h3>
                  <span className="hidden sm:inline-flex items-center rounded-full border border-concrete-700 bg-concrete-800 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-concrete-400">
                    {a.badge}
                  </span>
                </div>
                <p className="font-sans text-sm leading-relaxed text-concrete-300 max-w-xl">{a.desc}</p>
              </div>
              <span className="shrink-0 font-mono text-lg text-concrete-600 transition-all group-hover:translate-x-1 group-hover:text-toxic-400">
                →
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════ REVIEWS ══════════════ */}
      <section id="recenzii" className="bg-concrete-950 py-24">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="mb-16">
            <div className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-toxic-500">Ce spun membrii</div>
            <h2
              className="font-display uppercase leading-[0.92] text-concrete-50"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
            >
              Recenzii
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((r, i) => (
              <div
                key={i}
                className="group relative rounded-tile border border-concrete-700 bg-concrete-900 p-8 transition-colors hover:border-toxic-500/30"
              >
                <div
                  className="absolute top-4 right-5 font-display text-8xl leading-none select-none pointer-events-none"
                  style={{ color: "rgba(136,199,10,0.07)" }}
                  aria-hidden="true"
                >
                  "
                </div>

                <div className="mb-5 flex gap-1">
                  {Array.from({ length: r.rating }).map((_, si) => (
                    <Star key={si} size={12} className="fill-toxic-500 text-toxic-500" />
                  ))}
                </div>

                <p className="mb-8 font-sans text-sm leading-[1.8] text-concrete-200">
                  "{r.text}"
                </p>

                <div className="flex items-center gap-3 border-t border-concrete-700/40 pt-5">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-concrete-700 font-display text-sm uppercase text-concrete-300">
                    {r.author[0]}
                  </div>
                  <div>
                    <div className="font-cond text-sm font-bold uppercase tracking-wider text-concrete-100">{r.author}</div>
                    <div className="font-mono text-[9px] uppercase tracking-widest text-concrete-500">{r.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ FAQ ══════════════ */}
      <section className="bg-concrete-900 py-24">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="mb-16 grid gap-6 lg:grid-cols-2">
            <div>
              <div className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-toxic-500">Întrebări frecvente</div>
              <h2
                className="font-display uppercase leading-[0.92] text-concrete-50"
                style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
              >
                Ai<br />întrebări?
              </h2>
            </div>
            <p className="self-end font-sans text-base leading-relaxed text-concrete-300">
              Dacă nu găsești răspunsul pe care îl cauți, nu ezita să ne contactezi direct.
            </p>
          </div>

          <div className="max-w-3xl">
            <div className="acid-rule opacity-20" />
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-concrete-700/40">
                <button
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span
                    className={`font-cond text-lg font-bold uppercase tracking-wide transition-colors ${
                      openFaq === i ? "text-toxic-400" : "text-concrete-100"
                    }`}
                  >
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-concrete-400 transition-transform duration-300 ${
                      openFaq === i ? "rotate-180 text-toxic-400" : ""
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaq === i ? "max-h-48 pb-6" : "max-h-0"
                  }`}
                >
                  <p className="border-l-2 border-toxic-500/50 pl-5 font-sans text-base leading-relaxed text-concrete-300">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ CONTACT ══════════════ */}
      <section id="contact" className="bg-concrete-950 py-24">
        <div className="mx-auto max-w-[1400px] px-6">

          {/* Programează-te CTA strip */}
          <div className="mb-16 rounded-tile border border-toxic-500/25 bg-concrete-900 p-10 grid gap-6 lg:grid-cols-[1fr_auto] items-center">
            <div>
              <div className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-toxic-500">Gata să începi?</div>
              <h2
                className="font-display uppercase leading-[0.9] text-concrete-50"
                style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
              >
                Programează-te<br />
                <span className="text-toxic-400">azi</span>
              </h2>
            </div>
            <div className="flex flex-col gap-3 items-start lg:items-end">
              <a
                href="tel:+40771551099"
                className="inline-flex items-center gap-2.5 rounded-full bg-toxic-500 px-8 py-3.5 font-cond text-sm font-bold uppercase tracking-widest text-concrete-950 shadow-glow transition hover:bg-toxic-400 btn-toxic"
              >
                <Phone size={14} strokeWidth={2.5} />
                +40 771 551 099
              </a>
              <a
                href="mailto:ozakiarena@gmail.com"
                className="font-mono text-xs text-concrete-400 transition hover:text-toxic-400"
              >
                ozakiarena@gmail.com
              </a>
            </div>
          </div>

          {/* Contact grid */}
          <div className="grid gap-10 lg:grid-cols-[380px_1fr]">

            {/* Left: schedule + info */}
            <div className="space-y-10">

              {/* Schedule */}
              <div>
                <div className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-toxic-500">Program</div>
                <div className="border border-concrete-700/40 rounded-tile overflow-hidden">
                  {schedule.map((row, i) => (
                    <div
                      key={row.day}
                      className={`flex items-center justify-between px-5 py-4 ${
                        i < schedule.length - 1 ? "border-b border-concrete-700/40" : ""
                      } ${!row.closed ? "bg-toxic-500/5" : "bg-concrete-900"}`}
                    >
                      <span className="font-cond text-base font-bold uppercase tracking-wide text-concrete-100">
                        {row.day}
                      </span>
                      <span
                        className={
                          row.closed
                            ? "font-mono text-xs uppercase tracking-widest text-concrete-500"
                            : "font-display text-xl text-toxic-400"
                        }
                      >
                        {row.hours}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 font-sans text-xs leading-relaxed text-concrete-500">
                  * Orarul poate varia în perioadele de sărbătoare sau competiții.
                </p>
              </div>

              {/* Contact info */}
              <div>
                <div className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-toxic-500">Contact</div>
                <div className="space-y-5">
                  {[
                    { Icon: MapPin, label: "Adresă",  value: "Strada Ștefan cel Mare nr. 152\nSibiu, 550137", href: null },
                    { Icon: Phone,  label: "Telefon", value: "+40 771 551 099",       href: "tel:+40771551099" },
                    { Icon: Mail,   label: "Email",   value: "ozakiarena@gmail.com",  href: "mailto:ozakiarena@gmail.com" },
                  ].map(({ Icon, label, value, href }) => (
                    <div key={label} className="flex gap-3">
                      <div className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-tile border border-concrete-700 bg-concrete-900">
                        <Icon size={13} className="text-toxic-500" />
                      </div>
                      <div>
                        <div className="mb-1 font-mono text-[9px] uppercase tracking-widest text-concrete-500">{label}</div>
                        {href ? (
                          <a href={href} className="font-sans text-sm text-concrete-200 transition hover:text-toxic-400 whitespace-pre-line">
                            {value}
                          </a>
                        ) : (
                          <p className="font-sans text-sm text-concrete-200 whitespace-pre-line">{value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Map */}
            <div className="overflow-hidden rounded-tile border border-concrete-700 min-h-[400px]">
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=24.130%2C45.782%2C24.165%2C45.798&layer=mapnik&marker=45.7898%2C24.1475"
                title="Ozaki Arena pe hartă"
                loading="lazy"
                allowFullScreen
                className="block w-full h-full border-0"
                style={{ minHeight: "400px" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ FOOTER ══════════════ */}
      <footer className="border-t border-concrete-800 bg-concrete-950">
        <div className="mx-auto max-w-[1400px] px-6 py-12">
          <div className="grid gap-10 md:grid-cols-[1fr_auto_auto] items-start">

            {/* Brand */}
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="relative grid h-9 w-9 place-items-center rounded-tile border border-toxic-500 bg-concrete-900 font-display text-xl leading-none text-toxic-400 shadow-glow-sm">
                  O
                  <span className="absolute bottom-0 right-0.5 font-mono text-[7px] text-toxic-500">8</span>
                </div>
                <div>
                  <div className="font-cond text-sm font-bold uppercase tracking-[0.18em] text-concrete-200">Ozaki Arena</div>
                  <div className="font-mono text-[9px] uppercase tracking-widest text-concrete-500">Sibiu, România</div>
                </div>
              </div>
              <p className="max-w-[220px] font-sans text-xs leading-relaxed text-concrete-500">
                Sala de escaladă din Sibiu — un spațiu pentru pasionați de toate nivelele.
              </p>
            </div>

            {/* Nav */}
            <div>
              <div className="mb-4 font-mono text-[9px] uppercase tracking-widest text-concrete-600">Navigare</div>
              <div className="space-y-3">
                {navLinks.map(([href, label]) => (
                  <a
                    key={href}
                    href={href}
                    className="block font-mono text-xs uppercase tracking-widest text-concrete-400 transition hover:text-concrete-100"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>

            {/* Social */}
            <div>
              <div className="mb-4 font-mono text-[9px] uppercase tracking-widest text-concrete-600">Social</div>
              <div className="space-y-3">
                <a
                  href="https://www.facebook.com/OzakiArena/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block font-mono text-xs uppercase tracking-widest text-concrete-400 transition hover:text-concrete-100"
                >
                  Facebook ↗
                </a>
                <a
                  href="https://www.instagram.com/ozaki_arena/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block font-mono text-xs uppercase tracking-widest text-concrete-400 transition hover:text-concrete-100"
                >
                  Instagram ↗
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-concrete-800 pt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-[10px] text-concrete-600">
              © {new Date().getFullYear()} Ozaki Arena SRL · Toate drepturile rezervate
            </p>
            <a
              href="tel:+40771551099"
              className="font-mono text-[10px] text-concrete-600 transition hover:text-concrete-300"
            >
              +40 771 551 099
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
