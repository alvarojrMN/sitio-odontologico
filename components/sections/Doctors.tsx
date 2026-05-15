"use client";

const doctors = [
  {
    name: "Dr. Juan Pérez",
    specialty: "Ortodoncia",
    image: "/images1.jpg",
  },
  {
    name: "Dra. María López",
    specialty: "Endodoncia",
    image: "/images2.jpg",
  },
  {
    name: "Dr. Carlos Gómez",
    specialty: "Cirugía dental",
    image: "/images3.jpg",
  },
];

export default function Doctors() {
  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        {/* TITULO */}
        <p className="text-primary font-semibold mb-2">
          Nuestro equipo
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-dark mb-12">
          Especialistas en odontología
        </h2>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-8">
          {doctors.map((doctor, index) => (
            <div
              key={index}
              className="bg-light rounded-xl overflow-hidden shadow-md hover:shadow-xl transition group"
            >
              {/* IMAGEN */}
              <div className="overflow-hidden">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-[300px] object-cover group-hover:scale-105 transition duration-300"
                />
              </div>

              {/* INFO */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-dark">
                  {doctor.name}
                </h3>

                <p className="text-grayText">
                  {doctor.specialty}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}