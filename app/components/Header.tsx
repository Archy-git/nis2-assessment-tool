export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-lg px-6 py-3 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight text-white">
            NIS2 Guardian
          </h1>

          <nav className="flex items-center gap-8 text-slate-200">
            <a href="#vision" className="hover:text-white transition">
              Vision
            </a>
            <a href="#features" className="hover:text-white transition">
              Features
            </a>
            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
