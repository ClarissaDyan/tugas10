export default function ServicesPage() {
  const services = [
    { id: "ui-ux", title: "UI/UX Design", description: "Desain antarmuka modern & riset pengalaman pengguna." },
    { id: "frontend", title: "Frontend Development", description: "Implementasi UI responsif dan performa tinggi." },
    { id: "performance", title: "Optimasi Performa", description: "Audit & optimasi loading, bundle, dan runtime." },
  ];

  return (
    <main className="container py-12">
      <h1 className="text-3xl font-bold mb-4 text-brand-700">Layanan Kami</h1>
      <p className="text-[color:var(--muted-2)] mb-8 max-w-2xl">Pilih layanan untuk melihat detail dan contoh pekerjaan.</p>

      <div className="grid gap-6 md:grid-cols-3">
        {services.map(s => (
          <article key={s.id} className="card p-6">
            <h2 className="text-xl font-semibold text-brand-700 mb-2">{s.title}</h2>
            <p className="text-[color:var(--muted-2)] mb-4">{s.description}</p>
            <a href={`/services/${s.id}`} className="btn-outline inline-block">Lihat detail</a>
          </article>
        ))}
      </div>
    </main>
  );
}