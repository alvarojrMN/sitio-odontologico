"use client";

import { FaCheckCircle } from "react-icons/fa";

export default function About() {
  return (
    <section className="w-full py-20 bg-light bg-[#f0fdfd]">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* IMÁGENES */}
        <div className="relative flex justify-center">
          
          <div className="grid grid-cols-1 gap-4">
            <img
              src="/dentis.png"
              alt="Tratamiento"
              className="rounded-xl object-cover w-full h-[480px] col-span-2"
            />
          </div>

          {/* EFECTO DECORATIVO */}
          <div className="absolute -z-10 w-[300px] h-[300px] bg-primary/20 rounded-full blur-3xl"></div>
        </div>

        {/* TEXTO */}
        <div className="space-y-6">
          
          <p className="text-primary font-semibold">
            Sobre nosotros
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-dark leading-tight">
            Cuidamos tu sonrisa con tecnología moderna
          </h2>

          <p className="text-grayText">
            Somos una clínica odontológica comprometida con brindar atención
            de alta calidad, combinando experiencia profesional y tecnología
            avanzada para garantizar los mejores resultados.
          </p>

          {/* LISTA */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-primary" />
              <p>Atención personalizada</p>
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-primary" />
              <p>Equipos de última tecnología</p>
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-primary" />
              <p>Especialistas certificados</p>
            </div>
          </div>

          {/* CONTACTO */}
          <div className="pt-4">
            <p className="text-dark font-semibold">
              📞 +57 300 123 4567
            </p>
          </div>
        </div>
      </div>
    </section>
  );
} 