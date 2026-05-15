import "./globals.css";
import Navbar from "@/components/layout/Navbar"
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import Doctors from "@/components/sections/Doctors";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Viaja Ya | Agencia de Viajes",
  description: "Vuelos, hoteles y experiencias al mejor precio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body
        className="antialiased min-h-screen">
          <Navbar />
          <Hero />
          <Services />
          <About />
          <Doctors />
          <Footer />
        {children}
      </body>
    </html>
  );
}
