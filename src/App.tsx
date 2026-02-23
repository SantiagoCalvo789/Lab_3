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
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setEnviado(formData)
  }

  return (
    <section className="contact-us">
      <form onSubmit={handleSubmit}>
        <input
          ref={matriculaRef}
          placeholder="Matrícula"
          type="text"
          name="matricula"
          value={formData.matricula}
          onChange={handleChange}
          required
        />
        <input
          placeholder="Nombre"
          type="text"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          required
        />
        <input
          placeholder="Apellidos"
          type="text"
          name="apellidos"
          value={formData.apellidos}
          onChange={handleChange}
          required
        />
        <input
          placeholder="Edad"
          type="text"
          name="edad"
          value={formData.edad}
          onChange={handleChange}
        />
        <input
          placeholder="Universidad"
          type="text"
          name="universidad"
          value={formData.universidad}
          onChange={handleChange}
        />
        <input
          placeholder="Carrera"
          type="text"
          name="carrera"
          value={formData.carrera}
          onChange={handleChange}
        />
        <button type="submit">ENVIAR</button>
      </form>

      {enviado && (
        <div className="result-list">
          <p>Matrícula: {enviado.matricula}</p>
          <p>Nombre: {enviado.nombre}</p>
          <p>Apellidos: {enviado.apellidos}</p>
          <p>Edad: {enviado.edad}</p>
          <p>Universidad: {enviado.universidad}</p>
          <p>Carrera: {enviado.carrera}</p>
        </div>
      )}
    </section>
  )
}

export default App
