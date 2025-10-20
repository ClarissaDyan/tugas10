"use client";

export default function Hero() {
  return (
    <section className="relative isolate">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-50 via-white to-brand-50" />
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-20 grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <p className="inline-block rounded-full bg-brand-50 px-4 py-2 text-lg md:text-xl font-bold text-brand-600">Selamat datang</p>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-brand-700">Buat pengalaman web yang memukau</h1>
          <p className="text-lg text-[color:var(--muted-2)] max-w-xl">
            Kami mendesain antarmuka yang rapi, cepat, dan responsif untuk membantu produk Anda tampil profesional dan mudah digunakan.
          </p>

          <div className="flex flex-wrap gap-3">
            <a href="#services" className="btn-primary inline-flex items-center rounded-xl px-5 py-3 font-medium">Lihat Layanan</a>
            <a href="#about" className="btn-outline inline-flex items-center rounded-xl px-4 py-2">Tentang Kami</a>
          </div>

          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[color:var(--muted)]">
            <li className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 text-brand-600 font-semibold">✓</span>
              Desain responsif & modern
            </li>
            <li className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-100 text-brand-600 font-semibold">✓</span>
              Kinerja & aksesibilitas
            </li>
          </ul>
        </div>

        <div className="flex items-center justify-center">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border border-brand-100">
            <img src="https://www.gbscorporate.com/uploads/pexels-olia-danilevich-4974914.jpg" alt="Ilustrasi hero" className="w-full h-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}
