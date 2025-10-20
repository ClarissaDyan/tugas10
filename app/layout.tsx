import "../app/globals.css";
import Navbar from "../components/NavBar";

export const metadata = {
  title: "Katse.com",
  description: "Katse - Desain Web Profesional",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="antialiased">
        <Navbar />
        <main className="pt-16">{children}</main>
      </body>
    </html>
  );
}
