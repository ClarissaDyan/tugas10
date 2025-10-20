"use client";

export default function Footer() {
  return (
    <footer className="border-t border-brand-100 bg-brand-25">
      <div className="max-w-7xl mx-auto px-4 py-8 text-sm text-slate-600 flex items-center justify-between">
        <span>© {new Date().getFullYear()} Katse.com. Semua hak dilindungi.</span>
        <a href="#" className="text-brand-700 hover:text-brand-900">Katse.com</a>
      </div>
    </footer>
  );
}
