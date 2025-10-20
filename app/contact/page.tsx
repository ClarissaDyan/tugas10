import Contact from "../../components/Contact";

export const metadata = {
  title: "Kontak - Katse.com",
  description: "Hubungi kami untuk konsultasi dan layanan desain web.",
};

export default function ContactPage() {
  return (
    <main className="container py-12">
      <div className="max-w-3xl mx-auto">
        <Contact />
      </div>
    </main>
  );
}