import Image from "next/image";
import NetworkTrace from "./NetworkTrace";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden border-b border-ink-line px-6 sm:px-12"
    >
      {/* foto background */}
      <Image
        src="/hero-bg.jpg"
        alt=""
        fill
        priority
        className="object-cover object-[30%_center] opacity-70 grayscale"
      />

      {/* overlay gelap supaya teks tetap kontras */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />

      <NetworkTrace />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <p className="code-label mb-8">// portfolio.tsx — software engineer</p>

        <h1 className="flex flex-wrap items-baseline gap-4 leading-none">
          <span className="font-display text-6xl italic text-paper sm:text-8xl">
            Ibnu Najmi Iskandar
          </span>
          <span className="font-display text-4xl text-gold-soft sm:text-6xl">
            
          </span>
          <span className="font-display text-6xl font-bold uppercase tracking-tight text-paper sm:text-8xl">
            
          </span>
        </h1>

        <p className="mt-8 max-w-md font-body text-sm text-paper-muted sm:text-base">
          Membangun modul data untuk sistem berskala tim — dari struktur
          database hingga antarmuka yang jelas bagi penggunanya.
        </p>

        <div className="mt-10 flex items-center gap-4">
          <span className="rounded-full border border-gold/40 px-4 py-1.5 font-mono text-xs text-gold-soft">
            2023 — sekarang
          </span>
          <div className="h-px flex-1 bg-ink-line" />
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#projects" className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink hover:bg-gold-soft transition-colors">
            Lihat Proyek
          </a>
          <a href="#contact" className="rounded-full border border-gold/40 px-6 py-3 text-sm font-semibold text-gold-soft hover:border-gold transition-colors">
            Hubungi Saya
          </a>
        </div>
      </div>
    </section>
  );
}