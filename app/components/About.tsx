import { Mail } from "lucide-react";
import Image from "next/image";

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.04-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.29 0 .32.22.7.83.58C20.56 21.79 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.12 4.9.33 4.14.63c-.79.31-1.46.72-2.13 1.38C1.35 2.68.94 3.35.63 4.14.33 4.9.12 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.05 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13.66.66 1.33 1.07 2.13 1.38.76.3 1.64.51 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.05 2.15-.26 2.91-.56.79-.31 1.46-.72 2.13-1.38.66-.66 1.07-1.33 1.38-2.13.3-.76.51-1.64.56-2.91.06-1.27.07-1.68.07-4.95s-.01-3.67-.07-4.95c-.05-1.27-.26-2.15-.56-2.91-.31-.79-.72-1.46-1.38-2.13C21.32 1.35 20.65.94 19.86.63c-.76-.3-1.64-.51-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 12 18.16 6.16 6.16 0 0 0 12 5.84zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.41-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z" />
    </svg>
  );
}

const tools = [
  { name: "Next.js", level: 90 },
  { name: "React 19", level: 85 },
  { name: "TypeScript", level: 85 },
  { name: "Prisma", level: 80 },
  { name: "MySQL / PostgreSQL", level: 75 },
  { name: "Tailwind CSS", level: 90 },
];

const experience = [
  {
    title: "SI Instalasi & Monitoring ISP PASSNET",
    role: "Software Engineer — Modul Master Data",
    period: "2024 — sekarang",
  },
];

const skills = [
  "CRUD & Server Actions",
  "Database Design",
  "REST/Server Components",
  "UI Konsisten (shadcn/ui)",
  "Kerja Tim & Kolaborasi",
];

export default function About() {
  return (
    <section id="about" className="border-b border-ink-line py-28">
      <div className="mx-auto max-w-6xl px-6">
        <p className="code-label mb-4">// about.tsx</p>

        <div className="grid gap-12 sm:grid-cols-12">
          {/* Kiri: foto + bio */}
          <div className="sm:col-span-4">
            <h2 className="font-display text-4xl text-paper">Hello!</h2>

            <div className="relative mt-6 aspect-[4/5] w-full overflow-hidden rounded-2xl border border-ink-line bg-ink-soft">
              <Image
                src="/hero-bg.jpg"
                alt="Foto Ibnu Najmi"
                fill
                className="object-cover grayscale"
              />
            </div>

            <p className="mt-6 font-body text-sm leading-relaxed text-paper-muted">
              Saya Ibnu Najmi, software engineer yang senang mengurai
              masalah data yang berantakan menjadi struktur yang rapi dan
              mudah dipahami orang lain. Bagi saya, kode yang baik bukan
              cuma yang jalan — tapi yang bisa dibaca dan dilanjutkan oleh
              siapa pun di tim, enam bulan dari sekarang.
            </p>
            <p className="mt-4 font-body text-sm leading-relaxed text-paper-muted">
              Di luar layar, saya menyalurkan energi yang sama lewat main
              bola bareng teman, motoran menyusuri jalan malam, dan
              sesekali mendaki — aktivitas yang mengajarkan saya soal
              kesabaran, membaca situasi, dan kerja sama tim.
            </p>
          </div>

          {/* Tengah: experience, skills, education */}
          <div className="sm:col-span-5">
            <p className="code-label mb-4">// experience</p>
            <div className="space-y-5">
              {experience.map((exp) => (
                <div
                  key={exp.title}
                  className="border-b border-ink-line pb-4"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-body text-sm font-semibold text-paper">
                      {exp.title}
                    </h3>
                    <span className="whitespace-nowrap font-mono text-xs text-paper-muted">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1 font-body text-xs text-paper-muted">
                    {exp.role}
                  </p>
                </div>
              ))}
            </div>

            <p className="code-label mb-4 mt-10">// skills</p>
            <ul className="space-y-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="font-body text-sm text-paper-muted"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          {/* Kanan: tools + socials */}
          <div className="sm:col-span-3">
            <p className="code-label mb-4">// tools</p>
            <div className="space-y-4">
              {tools.map((tool) => (
                <div key={tool.name}>
                  <div className="flex items-center justify-between">
                    <span className="font-body text-xs text-paper-muted">
                      {tool.name}
                    </span>
                    <span className="font-mono text-xs text-paper-muted">
                      {tool.level}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full rounded-full bg-ink-soft">
                    <div
                      className="h-1.5 rounded-full bg-gold"
                      style={{ width: `${tool.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="code-label mb-4 mt-10">// socials</p>
            <div className="flex flex-wrap gap-3">
              <a href="https://github.com/username" target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-line text-paper-muted hover:border-gold hover:text-gold-soft transition-colors">
                <GithubIcon size={16} />
              </a>
              <a href="https://linkedin.com/in/username" target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-line text-paper-muted hover:border-gold hover:text-gold-soft transition-colors">
                <LinkedinIcon size={16} />
              </a>
              <a href="https://www.instagram.com/ibnunajmi92?igsh=MWIyejJ1cm55c3Fs" target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-line text-paper-muted hover:border-gold hover:text-gold-soft transition-colors">
                <InstagramIcon size={16} />
              </a>
              <a href="mailto:najmi@example.com" className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-line text-paper-muted hover:border-gold hover:text-gold-soft transition-colors">
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Paragraf PASSNET detail, full width di bawah grid */}
        <p className="mt-12 max-w-3xl font-body leading-relaxed text-paper-muted">
          Salah satu pengalaman yang paling membentuk cara kerja saya:
          menangani modul{" "}
          <span className="text-gold-soft">Master Data</span> pada proyek{" "}
          <span className="text-gold-soft">
            Sistem Informasi Instalasi &amp; Monitoring ISP PASSNET
          </span>
          . Bekerja dalam tim kecil berisi 3 orang, saya bertanggung jawab
          penuh atas CRUD Area, POP, OLT, ODP, hingga ONT — mulai dari
          merancang relasi database, membangun server action, sampai
          memastikan tampilan tiap modul konsisten mengikuti standar UI dan
          koding yang kami sepakati bersama sebagai tim.
        </p>
      </div>
    </section>
  );
}