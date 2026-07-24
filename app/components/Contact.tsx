export default function Contact() {
  return (
    <section id="contact" className="py-28">
      <div className="mx-auto max-w-6xl px-6">
        <p className="code-label mb-4">// contact.tsx</p>
        <div className="flex flex-col items-start gap-6">
          <h2 className="font-display text-4xl text-paper">
            Mari Terhubung
          </h2>
          <p className="max-w-xl font-body leading-relaxed text-paper-muted">
            Terbuka untuk peluang kolaborasi, magang, atau sekadar diskusi
            seputar pengembangan aplikasi web. Jangan ragu untuk menghubungi
            saya lewat salah satu kanal di bawah ini.
          </p>

          <div className="mt-4 flex flex-wrap gap-4">
            <a href="mailto:najmi@example.com" className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink hover:bg-gold-soft transition-colors">
              Kirim Email
            </a>
            <a href="" target="_blank" rel="noopener noreferrer" className="rounded-full border border-gold/40 px-6 py-3 text-sm font-semibold text-gold-soft hover:border-gold transition-colors">
              GitHub
            </a>
            <a href="https://linkedin.com/in/username" target="_blank" rel="noopener noreferrer" className="rounded-full border border-gold/40 px-6 py-3 text-sm font-semibold text-gold-soft hover:border-gold transition-colors">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}