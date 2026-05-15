"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold text-primary">
          Odonto<span className="text-dark">Care</span>
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-dark font-medium">
          <Link href="#">Inicio</Link>
          <Link href="#">Servicios</Link>
          <Link href="#">Nosotros</Link>
          <Link href="#">Contacto</Link>
        </div>

        {/* Button */}
        <button className="hidden md:block bg-primary text-white px-5 py-2 rounded-lg hover:bg-secondary transition">
          Agendar cita
        </button>

        {/* Mobile Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white px-6 pb-4 flex flex-col gap-4">
          <Link href="#">Inicio</Link>
          <Link href="#">Servicios</Link>
          <Link href="#">Nosotros</Link>
          <Link href="#">Contacto</Link>

          <button className="bg-primary text-white py-2 rounded-lg">
            Agendar cita
          </button>
        </div>
      )}
    </nav>
  );
}