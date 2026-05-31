import { Mountain, Anchor, Zap, Users, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const activities = [
  {
    Icon: Mountain,
    color: "#3d7a52",
    title: "Boulder",
    desc: "Trasee fără coardă până la 4,5 m înălțime. Perfect pentru orice nivel — de la prima dată la perete până la concursuri.",
  },
  {
    Icon: Anchor,
    color: "#2d6fa3",
    title: "Escaladă cu Coardă",
    desc: "Pereți de până la 8 m cu asigurare top-rope și lead. Testează-ți limitele în siguranță.",
  },
  {
    Icon: Zap,
    color: "#c4763a",
    title: "Ninja Warrior",
    desc: "Parcursuri de obstacole cu rigle, inele și bare. Adrenalină garantată pentru toate vârstele.",
  },
  {
    Icon: Users,
    color: "#c9a227",
    title: "Copii & Familie",
    desc: "Panouri speciale pentru copii, club de vacanță și competiții. Distracție sigură pentru cei mici.",
  },
  {
    Icon: Dumbbell,
    color: "#8b4f35",
    title: "CrossFit & Fitness",
    desc: "Sală de antrenament separată la etaj, cursuri CrossFit și echipamente fitness complete.",
  },
];

const schedule = [
  { day: "Luni – Vineri", hours: "16:00 – 22:00", closed: false },
  { day: "Sâmbătă",       hours: "Închis",         closed: true },
  { day: "Duminică",      hours: "Închis",         closed: true },
];

const stats = [
  { n: "2019", l: "An fondare" },
  { n: "5+",   l: "Activități" },
  { n: "8 m",  l: "Înălțime maximă" },
  { n: "∞",    l: "Trasee noi" },
];

const tickerItems = [
  "BOULDER", "ESCALADĂ", "NINJA WARRIOR", "CROSSFIT", "COPII & FAMILIE",
  "BOULDER", "ESCALADĂ", "NINJA WARRIOR", "CROSSFIT", "COPII & FAMILIE",
  "BOULDER", "ESCALADĂ", "NINJA WARRIOR", "CROSSFIT", "COPII & FAMILIE",
];

export default function HomePage() {
  return (
    <>
      {/* ════════════ NAVBAR ════════════ */}
      <header className="sticky top-0 z-40 border-b border-concrete-700/80 bg-concrete-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1400px] items-center gap-4 px-6 py-3">
          <a href="#acasa" className="relative grid h-10 w-10 shrink-0 place-items-center rounded-tile border border-toxic-500 bg-concrete-900 font-display text-2xl leading-none text-toxic-400 shadow-glow-sm transition hover:shadow-glow">
            O
            <span className="absolute bottom-0.5 right-1 font-mono text-[8px] text-toxic-500">8</span>
          </a>

          <span className="font-cond text-lg font-bold uppercase tracking-[0.2em] text-concrete-50 select-none">
            Ozaki Arena
          </span>

          <nav className="nav-links-desktop ml-auto hidden gap-8 md:flex">
            {[
              ["#activitati", "Activități"],
              ["#despre", "Despre"],
              ["#program", "Program"],
              ["#contact", "Contact"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="font-mono text-xs uppercase tracking-widest text-concrete-300 transition hover:text-toxic-400"
              >
                {label}
              </a>
            ))}
          </nav>

          <a
            href="tel:+40771551099"
            className="ml-auto rounded-full border border-concrete-600 px-4 py-2 font-mono text-xs uppercase tracking-widest text-concrete-200 transition hover:border-toxic-500 hover:text-toxic-400 md:ml-4"
          >
            +40 771 551 099
          </a>
        </div>
      </header>

      {/* ════════════ HERO ════════════ */}
      <section id="acasa" className="concrete-tex border-b border-concrete-700 relative overflow-hidden">
        <div className="relative z-10 mx-auto grid max-w-[1400px] items-center gap-12 px-6 py-20 md:grid-cols-[72px_1fr_auto] md:gap-8" style={{ minHeight: "calc(100vh - 56px - 108px)" }}>

          <div className="hero-spine hidden flex-col items-center gap-4 self-stretch justify-center md:flex">
            <span
              className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-concrete-400"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", whiteSpace: "nowrap" }}
            >
              Sibiu · România · Est. 2019
            </span>
            <span className="w-px flex-1 max-h-20 min-h-10 bg-toxic-500" />
          </div>

          <div className="relative z-10">
            <div className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-toxic-500 hero-animate-1">
              <span className="h-px w-8 bg-toxic-500" />
              Raului No. 30 · Sibiu
            </div>

            <h1 className="font-display text-[clamp(3.5rem,10vw,9rem)] uppercase leading-[0.9] text-concrete-50 hero-animate-1">
              Urcă.<br />
              Explorează.<br />
              <span className="text-toxic-400">Cucerești.</span>
            </h1>

            <p className="mt-7 max-w-md font-sans text-lg leading-relaxed text-concrete-200 hero-animate-2">
              Sala de escaladă din Sibiu — boulder, coardă, Ninja Warrior și activități pentru copii și adulți.
            </p>

            <div className="mt-9 flex flex-wrap gap-4 hero-animate-3">
              <a href="#activitati">
                <Button variant="primary">Descoperă activitățile</Button>
              </a>
              <a href="#contact">
                <Button variant="ghost">Găsește-ne →</Button>
              </a>
            </div>
          </div>

          <div className="relative mx-auto hidden md:block">
            <div className="oxy-glow pointer-events-none absolute inset-0 -m-8" />
            <div className="relative h-72 w-72 overflow-hidden rounded-tile border border-concrete-600 bg-concrete-900 concrete-tex">
              <div className="oxy-glow absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute left-4 top-3 font-display text-sm uppercase leading-tight text-toxic-500">
                Raului<br />No.30
              </div>
              <div className="absolute right-4 top-3 font-display text-xl uppercase text-toxic-500">Sibiu</div>
              <div className="absolute inset-0 grid place-items-center">
                <div className="relative font-display text-[10rem] leading-none text-concrete-950">
                  O
                  <span className="absolute -bottom-2 right-[-1.4rem] font-display text-4xl text-concrete-950">8</span>
                </div>
              </div>
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-display text-4xl uppercase text-concrete-950">Ozaki</div>
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 font-display text-xl uppercase text-concrete-950">Arena</div>
            </div>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-2 border-t border-concrete-700/60 md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.l}
              className={`px-6 py-6 md:px-10 ${i < stats.length - 1 ? "border-r border-concrete-700/40" : ""}`}
            >
              <div className="font-display text-4xl leading-none text-concrete-50">{s.n}</div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-widest text-concrete-400">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════ TICKER ════════════ */}
      <div className="overflow-hidden bg-toxic-500 py-3" aria-hidden="true">
        <div className="ticker-track">
          {tickerItems.map((item, i) => (
            <span key={i} className="px-6 font-display text-base uppercase tracking-[0.2em] text-concrete-950 select-none">
              {item} <span className="opacity-30 pl-6">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ════════════ ACTIVITIES ════════════ */}
      <section id="activitati" className="bg-concrete-900 py-24">
        <div className="mx-auto max-w-[1400px] px-6">

          <div className="mb-14 grid gap-6 lg:grid-cols-[1fr_auto]">
            <div>
              <div className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-toxic-500">Ce facem</div>
              <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] uppercase leading-[0.95] text-concrete-50">
                Activități<br />pentru toți
              </h2>
            </div>
            <p className="max-w-sm self-end font-sans text-base leading-relaxed text-concrete-300">
              De la primii pași pe perete până la antrenamente de performanță — indiferent de nivel sau vârstă.
            </p>
          </div>

          <div className="acid-rule mb-0 opacity-20" />

          <div>
            {activities.map((a, i) => (
              <div
                key={a.title}
                className="activity-row group grid grid-cols-[3rem_2.5rem_1fr_2rem] items-center gap-6 border-b border-concrete-700/40 py-7 pl-4 hover:bg-concrete-800/30 md:grid-cols-[4rem_3rem_1fr_2rem] md:gap-8"
                style={{ "--ac": a.color }}
              >
                <span className="font-mono text-xs uppercase tracking-widest text-concrete-500">0{i + 1}</span>
                <a.Icon size={28} className="hidden sm:block shrink-0 text-concrete-400 transition-colors group-hover:text-toxic-500" strokeWidth={1.5} />
                <div>
                  <h3 className="font-display text-[clamp(1.5rem,2.5vw,2.5rem)] uppercase leading-none text-concrete-50 transition-colors group-hover:text-toxic-400">
                    {a.title}
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-concrete-300">{a.desc}</p>
                </div>
                <span className="justify-self-end font-mono text-lg text-concrete-500 transition-all group-hover:translate-x-1 group-hover:text-toxic-400">→</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════ ABOUT ════════════ */}
      <section id="despre" className="bg-concrete-950 py-24 overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6">

          <div className="mb-14">
            <div className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-toxic-500">Povestea noastră</div>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] uppercase leading-[0.95] text-concrete-50">
              Creată de pasionați,<br />
              <span className="text-concrete-400">pentru pasionați</span>
            </h2>
          </div>

          <div className="about-deco mb-14 grid gap-10 lg:grid-cols-[280px_1fr]">
            <div className="hidden lg:block">
              <span
                className="font-display text-[10rem] leading-none tracking-tight select-none"
                style={{ color: "rgba(243,237,225,0.04)" }}
              >
                2019
              </span>
            </div>
            <div className="space-y-5 self-center">
              <p className="font-sans text-base leading-[1.85] text-concrete-300">
                Ozaki Arena a luat naștere din dorința a trei sibieni — Alex Macrea, Adi Nistor și Alex Presecan — de a oferi comunității locale un spațiu dedicat escaladei.
              </p>
              <p className="font-sans text-base leading-[1.85] text-concrete-300">
                Sala noastră păstrează și cel mai vechi panou de cățărat din Sibiu, un simbol al comunității noastre. Suntem un loc prietenos și deschis, potrivit atât pentru cei care fac primii pași pe perete, cât și pentru alpiniști cu experiență.
              </p>
              <p className="font-sans text-base leading-[1.85] text-concrete-300">
                Vino să faci parte din familia Ozaki Arena!
              </p>
            </div>
          </div>

          <div className="acid-rule opacity-20" />
          <div className="grid grid-cols-2 gap-0 pt-10 md:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.l}
                className={`pb-2 pr-6 ${i < stats.length - 1 ? "border-r border-concrete-700/40 mr-6" : ""}`}
              >
                <div className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-none text-toxic-400">{s.n}</div>
                <div className="mt-2 font-mono text-[10px] uppercase tracking-widest text-concrete-400">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════ SCHEDULE ════════════ */}
      <section id="program" className="bg-concrete-800 py-24">
        <div className="mx-auto max-w-[1400px] px-6">

          <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_auto]">
            <div>
              <div className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-toxic-500">Orar</div>
              <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] uppercase leading-[0.95] text-concrete-50">
                Program de<br />funcționare
              </h2>
            </div>
          </div>

          <div className="max-w-2xl">
            <div className="border-t border-concrete-600/40" />
            {schedule.map((row) => (
              <div
                key={row.day}
                className="flex items-baseline justify-between border-b border-concrete-600/40 py-6"
              >
                <span className="font-display text-[clamp(1.2rem,2.5vw,2rem)] uppercase tracking-wide text-concrete-50">
                  {row.day}
                </span>
                <span
                  className={
                    row.closed
                      ? "font-mono text-sm uppercase tracking-widest text-concrete-500"
                      : "font-display text-[clamp(1.4rem,2.8vw,2.2rem)] uppercase tracking-wide text-toxic-400"
                  }
                >
                  {row.hours}
                </span>
              </div>
            ))}
            <p className="mt-6 font-sans text-sm leading-relaxed text-concrete-400">
              * Orarul poate varia în perioada sărbătorilor sau a competițiilor. Contactați-ne pentru confirmare.
            </p>
          </div>

          <div className="mt-16 max-w-2xl rounded-tile border border-concrete-600 bg-concrete-900/60 p-8">
            <div className="mb-2 font-mono text-xs uppercase tracking-[0.25em] text-toxic-500">Newsletter</div>
            <h3 className="mb-6 font-display text-2xl uppercase text-concrete-50">Rămâi la curent</h3>
            <div className="flex gap-3">
              <Input type="email" placeholder="fan@ozaki.arena" className="flex-1" />
              <Button variant="lime" size="sm">Abonare</Button>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════ CONTACT ════════════ */}
      <section id="contact" className="bg-concrete-900 py-24">
        <div className="mx-auto max-w-[1400px] px-6">

          <div className="mb-14">
            <div className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-toxic-500">Contact</div>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] uppercase leading-[0.95] text-concrete-50">
              Vino la noi
            </h2>
          </div>

          <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
            <div className="space-y-8">
              {[
                {
                  label: "Adresă",
                  content: (
                    <p className="font-sans font-medium leading-relaxed text-concrete-100">
                      Strada Ștefan cel Mare nr. 152<br />Sibiu, 550137
                    </p>
                  ),
                },
                {
                  label: "Telefon",
                  content: (
                    <a href="tel:+40771551099" className="font-sans font-medium text-toxic-400 transition hover:text-toxic-300">
                      +40 771 551 099
                    </a>
                  ),
                },
                {
                  label: "Email",
                  content: (
                    <a href="mailto:ozakiarena@gmail.com" className="font-sans font-medium text-toxic-400 transition hover:text-toxic-300">
                      ozakiarena@gmail.com
                    </a>
                  ),
                },
                {
                  label: "Social Media",
                  content: (
                    <div className="flex gap-3 flex-wrap">
                      <a
                        href="https://www.facebook.com/OzakiArena/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-tile border border-concrete-600 px-4 py-2 font-cond text-xs font-bold uppercase tracking-widest text-concrete-200 transition hover:border-toxic-500 hover:text-toxic-400"
                      >
                        Facebook
                      </a>
                      <a
                        href="https://www.instagram.com/ozaki_arena/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-tile border border-concrete-600 px-4 py-2 font-cond text-xs font-bold uppercase tracking-widest text-concrete-200 transition hover:border-toxic-500 hover:text-toxic-400"
                      >
                        Instagram
                      </a>
                    </div>
                  ),
                },
              ].map(({ label, content }) => (
                <div key={label}>
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-concrete-400">{label}</p>
                  {content}
                </div>
              ))}
            </div>

            <div className="overflow-hidden rounded-tile border border-concrete-700 h-96 lg:h-auto min-h-80">
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=24.130%2C45.782%2C24.165%2C45.798&layer=mapnik&marker=45.7898%2C24.1475"
                title="Ozaki Arena pe hartă"
                loading="lazy"
                allowFullScreen
                className="w-full h-full border-0 block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ════════════ FOOTER ════════════ */}
      <footer className="border-t border-concrete-800 bg-concrete-950">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-4 px-6 py-8">
          <div className="relative grid h-10 w-10 shrink-0 place-items-center rounded-tile border border-toxic-500 bg-concrete-900 font-display text-2xl leading-none text-toxic-400 shadow-glow-sm">
            O
            <span className="absolute bottom-0.5 right-1 font-mono text-[8px] text-toxic-500">8</span>
          </div>

          <div>
            <div className="font-cond text-sm font-bold uppercase tracking-[0.2em] text-concrete-200">Ozaki Arena</div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-concrete-500">Raului No.30 · Sibiu, România</div>
          </div>

          <p className="ml-auto font-mono text-xs text-concrete-500">
            © {new Date().getFullYear()} Ozaki Arena SRL
          </p>

          <div className="flex gap-6">
            <a
              href="https://www.facebook.com/OzakiArena/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-concrete-400 transition hover:text-concrete-100"
            >
              Facebook
            </a>
            <a
              href="https://www.instagram.com/ozaki_arena/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-concrete-400 transition hover:text-concrete-100"
            >
              Instagram
            </a>
            <a
              href="mailto:ozakiarena@gmail.com"
              className="font-mono text-xs text-concrete-400 transition hover:text-concrete-100"
            >
              ozakiarena@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
