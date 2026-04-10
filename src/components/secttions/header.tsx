export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-12 py-5 mix-blend-multiply bg-transparent">
      <span className="font-playfair text-lg font-black tracking-[6px] text-charcoal uppercase">
        N
      </span>
      <div className="flex gap-10">
        <a
          href="#editorial"
          className="nav-link text-[9px] tracking-[3px] uppercase text-charcoal opacity-60 hover:opacity-100 transition-opacity no-underline"
        >
          Editorial
        </a>
        <a
          href="#sobre"
          className="nav-link text-[9px] tracking-[3px] uppercase text-charcoal opacity-60 hover:opacity-100 transition-opacity no-underline"
        >
          Sobre
        </a>
        <a
          href="#contato"
          className="nav-link text-[9px] tracking-[3px] uppercase text-charcoal opacity-60 hover:opacity-100 transition-opacity no-underline"
        >
          Contato
        </a>
      </div>
      <span className="text-[9px] tracking-[3px] uppercase text-gold">
        Portfolio 2026
      </span>
    </header>
  );
}
