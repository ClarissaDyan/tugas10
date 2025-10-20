"use client";

export default function Contact() {
  return (
    <section id="kontak" className="py-20">
      <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-start">
        <div>
          <h2 className="text-3xl font-bold text-brand-800">Mari Diskusi</h2>
          <p className="mt-3 text-slate-700">
            Email: hello@katse.com<br/>
            Telepon/WA: 08xx-xxxx-xxxx<br/>
            Jakarta, Indonesia
          </p>
          <div className="mt-6 flex gap-4">
            <a href="#" className="text-brand-700 hover:text-brand-900">Instagram</a>
            <a href="#" className="text-brand-700 hover:text-brand-900">TikTok</a>
            <a href="#" className="text-brand-700 hover:text-brand-900">LinkedIn</a>
          </div>
        </div>

        <form className="rounded-2xl border border-brand-100 bg-white p-6 shadow-sm grid gap-3"
              onSubmit={(e) => { e.preventDefault(); alert("Pesan terkirim"); window.location.reload(); }}>
          <input className="rounded-lg border px-4 py-2" placeholder="Nama" required />
          <input type="email" className="rounded-lg border px-4 py-2" placeholder="Email" required />
          <textarea className="rounded-lg border px-4 py-2 min-h-[120px]" placeholder="Pesan" required />
          <button className="rounded-xl bg-brand-600 text-white px-5 py-3 font-medium hover:bg-brand-500" type="submit">
            Kirim
          </button>
        </form>
      </div>
    </section>
  );
}
