"use client";

import Link from "next/link";

export default function Services() {
  const services = [
    { id: "ui-ux", title: "UI/UX Design", desc: "Desain antarmuka modern & mudah digunakan." },
    { id: "frontend", title: "Frontend Development", desc: "Implementasi UI responsif dan cepat." },
    { id: "performance", title: "Optimasi Performa", desc: "Tingkatkan kecepatan dan UX." },
  ];

  return (
    <section id="services" className="py-20">
      <div className="container text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-brand-700">Layanan Kami</h2>
        <p className="mx-auto max-w-2xl text-[color:var(--muted-2)] mb-8">
          Pilih layanan untuk melihat detail.
        </p>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <div key={s.id} className="card p-6 text-left">
              <h3 className="text-xl font-semibold text-brand-700 mb-2">{s.title}</h3>
              <p className="text-[color:var(--muted-2)] mb-4">{s.desc}</p>
              <Link href={`/services/${s.id}`} className="btn-primary inline-block">
                Lihat Layanan
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
