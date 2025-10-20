"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    const header = document.querySelector("header");
    const offset = header ? header.getBoundingClientRect().height : 64;
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
      history.replaceState(null, "", `#${id}`);
      return;
    }
    // jika bukan di home, navigasi ke home dengan hash
    window.location.href = `/#${id}`;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[999] bg-brand-600/95 backdrop-blur border-b border-brand-700">
      <nav className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between text-white">
        <div className="flex items-center gap-4">
          <Link href="/" className="font-semibold text-xl text-white">Katse.com</Link>
        </div>

        <ul className="hidden md:flex items-center gap-6">
          <li>
            {pathname === "/" ? (
              <a href="#services" onClick={(e) => handleAnchor(e, "services")} className="text-white/90 hover:text-white">Layanan</a>
            ) : (
              <Link href="/services" className="text-white/90 hover:text-white">Layanan</Link>
            )}
          </li>

          <li>
            {pathname === "/" ? (
              <a href="#about" onClick={(e) => handleAnchor(e, "about")} className="text-white/90 hover:text-white">Tentang</a>
            ) : (
              <Link href="/about" className="text-white/90 hover:text-white">Tentang</Link>
            )}
          </li>

          <li>
            {/* Kontak biasanya di halaman/section kontak */}
            {pathname === "/" ? (
              <a href="#kontak" onClick={(e) => handleAnchor(e, "kontak")} className="text-white/90 hover:text-white">Kontak</a>
            ) : (
              <Link href="/contact" className="text-white/90 hover:text-white">Kontak</Link>
            )}
          </li>
        </ul>
      </nav>
    </header>
  );
}
