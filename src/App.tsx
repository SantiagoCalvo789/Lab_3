import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import './App.css'

type FormData = {
  matricula: string
  nombre: string
  apellidos: string
  edad: string
  universidad: string
  carrera: string
}

function useFocus<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    ref.current?.focus()
  }, [])

  return ref
}

function App() {
  const [formData, setFormData] = useState<FormData>({
    matricula: '',
    nombre: '',
    apellidos: '',
    edad: '',
    universidad: '',
    carrera: '',
  })
  const [enviado, setEnviado] = useState<FormData | null>(null)
  const matriculaRef = useFocus<HTMLInputElement>()

  useEffect(() => {
    if (!enviado) return
    document.title = `Registro: ${enviado.nombre || 'Sin nombre'}`
  }, [enviado])

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setEnviado(formData)
  }

  return (
    <main className="container">
      <h1>Formulario de Registro</h1>

      <form className="formulario" onSubmit={handleSubmit}>
        <label>
          Matrícula
          <input
            ref={matriculaRef}
            type="text"
            name="matricula"
            value={formData.matricula}
            onChange={handleChange}
          />
        </label>

        <label>
          Nombre
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
          />
        </label>

        <label>
          Apellidos
          <input
            type="text"
            name="apellidos"
            value={formData.apellidos}
            onChange={handleChange}
          />
        </label>

        <label>
          Edad
          <input
            type="text"
            name="edad"
            value={formData.edad}
            onChange={handleChange}
          />
        </label>

        <label>
          Universidad
          <input
            type="text"
            name="universidad"
            value={formData.universidad}
            onChange={handleChange}
          />
        </label>

        <label>
          Carrera
          <input
            type="text"
            name="carrera"
            value={formData.carrera}
            onChange={handleChange}
          />
        </label>

        <button type="submit">Enviar</button>
      </form>

      {enviado && (
        <section className="resultado">
          <h2>Datos enviados</h2>
          <p>Matrícula: {enviado.matricula}</p>
          <p>Nombre: {enviado.nombre}</p>
          <p>Apellidos: {enviado.apellidos}</p>
          <p>Edad: {enviado.edad}</p>
          <p>Universidad: {enviado.universidad}</p>
          <p>Carrera: {enviado.carrera}</p>
        </section>
      )}
    </main>
  )
}

export default App
