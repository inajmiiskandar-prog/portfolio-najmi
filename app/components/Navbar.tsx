export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-ink-line bg-ink/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-lg text-paper">
          Ibnu Najmi Iskandar
        </a>
        <div className="flex gap-6 font-mono text-sm text-paper-muted">
          <a href="#about" className="hover:text-gold-soft transition-colors">
            About
          </a>
          <a href="#projects" className="hover:text-gold-soft transition-colors">
            Projects
          </a>
          <a href="#contact" className="hover:text-gold-soft transition-colors">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}