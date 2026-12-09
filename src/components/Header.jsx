
import { useState } from 'react'

function Header({ perfil }) {
  const [menuAbierto, setMenuAbierto] = useState(false)

  return (
    <header className="w-full border-b border-[#2A3440] bg-[#08090B]">
      <nav className="max-w-7xl mx-auto px-5 py-4 flex flex-wrap items-center justify-between gap-4">

        {/* Marca personal */}
        <a
          href="#inicio"
          className="text-xl min-[640px]:text-2xl font-bold text-white tracking-wider"
        >
          {perfil.marca}
          <span className="text-[#8997A6]">.</span>
        </a>

        {/* Acciones */}
        <div className="flex items-center gap-3 min-[640px]:order-3">

          {/* LinkedIn */}
          <a
            href={perfil.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#2A3440] text-white px-4 py-2 rounded-full text-sm hover:bg-[#3B4858] transition"
          >
            LinkedIn ↗
          </a>

          {/* Hamburguesa: solo móvil */}
          <button
            type="button"
            onClick={() => setMenuAbierto(!menuAbierto)}
            className="min-[640px]:hidden text-white text-2xl px-2"
            aria-label="Abrir o cerrar menú"
            aria-expanded={menuAbierto}
          >
            {menuAbierto ? '✕' : '☰'}
          </button>
        </div>

        {/* Navegación */}
        <div
          className={`
            ${menuAbierto ? 'flex' : 'hidden'}
            min-[640px]:flex
            flex-col min-[640px]:flex-row
            items-center gap-5
            w-full min-[640px]:w-auto
            min-[640px]:order-2
            text-sm text-gray-300
          `}
        >
          <a
            href="#inicio"
            onClick={() => setMenuAbierto(false)}
            className="hover:text-white transition"
          >
            Inicio
          </a>

          <a
            href="#"
            onClick={() => setMenuAbierto(false)}
            className="hover:text-white transition"
          >
            Servicios
          </a>

          <a
            href={`https://wa.me/${perfil.whatsapp}?text=Hola,%20vi%20tu%20portafolio`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuAbierto(false)}
            className="hover:text-white transition"
          >
            Contacto
          </a>
        </div>

      </nav>
    </header>
  )
}

export default Header
