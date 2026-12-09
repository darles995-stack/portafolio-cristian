
function Perfil({ perfil }) {
  return (
    <section
      id="inicio"
      className="max-w-7xl mx-auto px-6 py-16 md:py-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">

        {/* COLUMNA 1: Presentación */}
        <div className="space-y-6 order-1">

          <p className="text-[#8997A6] uppercase tracking-widest text-sm">
            {perfil.disponibilidad} · {perfil.ciudad}
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Hola, soy
            <span className="block text-[#8997A6]">
              {perfil.nombre}
            </span>
          </h1>

          <h2 className="text-lg text-gray-300">
            {perfil.profesion}
          </h2>

          {/* Tecnologías */}
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-3">
              Habilidades principales
            </p>

            <div className="flex flex-wrap gap-2">
              {perfil.tecnologias.map((tecnologia) => (
                <span
                  key={tecnologia}
                  className="border border-[#2A3440] text-white px-4 py-2 rounded-full text-sm"
                >
                  {tecnologia}
                </span>
              ))}
            </div>
          </div>

          {/* Contacto */}
          <div className="pt-2">
            <a
              href={`https://wa.me/${perfil.whatsapp}?text=Hola,%20vi%20tu%20portafolio`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#8997A6] text-[#08090B] font-semibold px-6 py-3 rounded-full hover:bg-white transition"
            >
              CONTÁCTAME
            </a>
          </div>

        </div>

        {/* COLUMNA 2: Descripción y proyectos */}
        <div className="space-y-6 order-2 lg:order-3">

          <p className="text-gray-400 leading-relaxed">
            {perfil.descripcion}
          </p>

          {/* Proyectos */}
          <div className="pt-2">
            <a
              href="#"
              className="inline-block bg-[#2A3440] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#3B4858] transition"
            >
              VER MIS PROYECTOS
            </a>
          </div>

        </div>

        {/* COLUMNA 3: Fotografía */}
        <div className="flex justify-center order-3 lg:order-2">
          <img
            src={perfil.fotografia}
            alt={`Fotografía de ${perfil.nombre}`}
            className="w-full max-w-sm aspect-[4/5] object-cover rounded-2xl border border-[#2A3440] shadow-2xl"
          />
        </div>

      </div>
    </section>
  )
}

export default Perfil
