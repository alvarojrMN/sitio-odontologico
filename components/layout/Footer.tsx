"use client";

import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full bg-[#1F2937] text-white text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid gap-10 md:grid-cols-4">
        
        {/* LOGO + DESCRIPCIÓN */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-4">
            OdontoCare
          </h2>
          <p className="text-gray-300">
            Clínica odontológica moderna enfocada en brindar la mejor atención
            para tu salud dental.
          </p>
        </div>

        {/* LINKS */}
        <div>
          <h3 className="font-semibold mb-4">Navegación</h3>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#">Inicio</a></li>
            <li><a href="#">Servicios</a></li>
            <li><a href="#">Nosotros</a></li>
            <li><a href="#">Contacto</a></li>
          </ul>
        </div>

        {/* SERVICIOS */}
        <div>
          <h3 className="font-semibold mb-4">Servicios</h3>
          <ul className="space-y-2 text-gray-300">
            <li>Limpieza dental</li>
            <li>Ortodoncia</li>
            <li>Blanqueamiento</li>
            <li>Implantes</li>
          </ul>
        </div>

        {/* CONTACTO */}
        <div>
          <h3 className="font-semibold mb-4">Contacto</h3>
          <ul className="space-y-2 text-gray-300">
            <li>📍 Bogotá, Colombia</li>
            <li>📞 +57 300 123 4567</li>
            <li>✉️ contacto@odontocare.com</li>
          </ul>

          {/* REDES */}
          <div className="flex gap-4 mt-4">
            <a className="bg-primary p-2 rounded-full hover:bg-secondary transition">
              <FaFacebookF />
            </a>
            <a className="bg-primary p-2 rounded-full hover:bg-secondary transition">
              <FaInstagram />
            </a>
            <a className="bg-primary p-2 rounded-full hover:bg-secondary transition">
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>

      {/* LINEA */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} OdontoCare. Todos los derechos reservados.
      </div>
    </footer>
  );
}