
import { useEffect, useState } from 'react'
import Header from './components/Header'
import Perfil from './components/Perfil'

function App() {
  const [perfil, setPerfil] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/data/perfil.json')
      .then((respuesta) => {
        if (!respuesta.ok) {
  throw new Error('No se pudo cargar el perfil')
}

if (!respuesta.headers.get('content-type')?.includes('application/json')) {
  throw new Error('No se encontró el archivo de datos del perfil')
}

return respuesta.json()
      })
      .then((datos) => {
        setPerfil(datos)
      })
      .catch((error) => {
        setError(error.message)
      })
      .finally(() => {
        setCargando(false)
      })
  }, [])

  if (cargando) {
    return <p className="text-white p-10">Cargando perfil...</p>
  }

  if (error) {
    return <p className="text-red-400 p-10">Error: {error}</p>
  }

  return (
    <main className="min-h-screen bg-[#08090B] text-white p-8">
      <Header perfil={perfil} />
      <Perfil perfil={perfil} />
      <h1 className="text-4xl font-bold">
        Hola, soy {perfil.nombre}
      </h1>

      <p className="text-gray-400 mt-4">
        {perfil.profesion}
      </p>

      <img
        src={perfil.fotografia}
        alt={`Fotografía de ${perfil.nombre}`}
        className="w-64 rounded-2xl mt-6"
      />
    </main>
  )
}

export default App
