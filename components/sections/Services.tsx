"use client";

import { imageConfigDefault } from "next/dist/shared/lib/image-config";
import { FaTooth, FaTeeth, FaSmile, FaUserMd } from "react-icons/fa";

const services = [
  {
    title: "Limpieza dental",
    image: "/dien1.png",
  },
  {
    title: "Ortodoncia",
    image: "/ortod2.png",
  },
  {
    title: "Blanqueamiento",
    image: "/blaco.png",
  },
  {
    title: "Consulta general",
    image: "/consul.png",
  },
];

export default function Services() {
  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        {/* TITULO */}
        <p className="text-primary font-semibold mb-2">
          Nuestros servicios
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-dark mb-12">
          Especialidades odontológicas
        </h2>

        {/* GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-light p-6 rounded-xl shadow-sm hover:shadow-lg transition cursor-pointer"
            >
              {/* ICONO */}
              <div className="text-4xl text-primary mb-4 group-hover:scale-110 transition">
<img
                  src={service.image}
                  className="w-full h-[220px] object-cover group-hover:scale-105 transition duration-300"
                />              </div>

              {/* TEXTO */}
              <h3 className="text-lg font-semibold text-dark">
                {service.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}