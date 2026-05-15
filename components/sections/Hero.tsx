"use client";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden">
      
      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#e0f7f7] to-[#0FC2C0]"></div>

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20">
        
        <div className="grid md:grid-cols-2 items-center gap-10">
          
          {/* TEXTO */}
          <div className="space-y-6 z-10">
            <h1 className="text-4xl md:text-5xl font-bold text-dark leading-tight">
              Cuidado dental moderno para tu sonrisa
            </h1>

            <p className="text-grayText text-lg max-w-md">
              Agenda tu cita con especialistas y recibe atención profesional
              con tecnología avanzada.
            </p>

            {/* FORM */}
            <div className="bg-white p-4 rounded-xl shadow-lg flex flex-col md:flex-row gap-3 max-w-xl">
              
              <input
                type="text"
                placeholder="Nombre"
                className="flex-1 border border-gray-200 rounded-lg px-4 py-2 outline-none focus:border-primary"
              />

              <input
                type="email"
                placeholder="Correo"
                className="flex-1 border border-gray-200 rounded-lg px-4 py-2 outline-none focus:border-primary"
              />

              <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-secondary transition">
                →
              </button>
            </div>
          </div>

          {/* IMAGEN */}
          <div className="relative flex justify-center">
            <img
              src="/odonti.png"
              alt="Dentista"
              className="w-[80%] md:w-full max-w-md relative z-10"
            />

            {/* EFECTO CIRCULO DETRÁS */}
            <div className="absolute w-[300px] h-[300px] md:w-[400px] md:h-[400px] bg-white/20 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}