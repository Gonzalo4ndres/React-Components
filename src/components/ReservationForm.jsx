// src/components/ReservationForm.jsx
import { useState } from 'react'

export default function ReservationForm() {
  const [form, setForm] = useState({ name: '', email: '', date: '', people: 1 })

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    // Validación simple
    if (!form.name || !form.email) {
      alert('Por favor completa nombre y email.')
      return
    }
    console.log('Reserva enviada', form)
    alert('Reserva recibida. Revisa la consola.')
    setForm({ name: '', email: '', date: '', people: 1 })
  }

  return (
    <section id="reservas" className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center mb-4">Reserva tu mesa</h2>
        <div className="row">
          <div className="col-md-6 mx-auto">
            <form onSubmit={handleSubmit} className="p-4 bg-white shadow rounded">
              <div className="mb-3">
                <label htmlFor="name" className="form-label">Nombre</label>
                <input id="name" name="name" className="form-control" value={form.name} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email</label>
                <input id="email" name="email" type="email" className="form-control" value={form.email} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label htmlFor="date" className="form-label">Fecha</label>
                <input id="date" name="date" type="date" className="form-control" value={form.date} onChange={handleChange} />
              </div>
              <div className="mb-3">
                <label htmlFor="people" className="form-label">Personas</label>
                <input id="people" name="people" type="number" min="1" className="form-control" value={form.people} onChange={handleChange} />
              </div>
              <button className="btn btn-primary w-100" type="submit">Reservar</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
