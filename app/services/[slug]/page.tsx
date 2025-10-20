import { notFound } from "next/navigation";

type Props = { params: { slug: string } };

const SERVICE_DATA: Record<string, { title: string; content: string }> = {
  "ui-ux": {
    title: "UI/UX Design",
    content:
      "Layanan UI/UX: wireframe, prototyping, testing pengguna, dan desain visual. Kami fokus pada alur yang jelas dan konversi.",
  },
  "frontend": {
    title: "Frontend Development",
    content:
      "Frontend Development: React/Next.js, performa, aksesibilitas, dan komponen yang dapat dipakai ulang.",
  },
  "performance": {
    title: "Optimasi Performa",
    content:
      "Optimasi Performa: audit bundle, critical rendering path, caching, dan best practice pemuatan aset.",
  },
};

export default function ServiceDetail({ params }: Props) {
  const { slug } = params;
  const service = SERVICE_DATA[slug];

  if (!service) return notFound();

  return (
    <main className="container py-12">
      <a href="/services" className="text-sm text-brand-600 hover:underline">← Kembali ke layanan</a>
      <h1 className="text-3xl font-bold mt-4 text-brand-700">{service.title}</h1>
      <p className="mt-6 text-[color:var(--muted-2)] max-w-3xl">{service.content}</p>
    </main>
  );
}

export async function generateStaticParams() {
  return Object.keys(SERVICE_DATA).map((slug) => ({ slug }));
}