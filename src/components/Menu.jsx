// src/components/Menu.jsx
import MenuItem from './MenuItem'

const platos = [
  { id: 1, name: 'Pizza Margarita', desc: 'Tomate, mozzarella y albahaca', price: '$8', img: 'https://picsum.photos/seed/p1/400/250' },
  { id: 2, name: 'Pasta Alfredo', desc: 'Salsa cremosa de queso', price: '$10', img: 'https://picsum.photos/seed/p2/400/250' },
  { id: 3, name: 'Ensalada César', desc: 'Lechuga, pollo y parmesano', price: '$7', img: 'https://picsum.photos/seed/p3/400/250' },
  { id: 4, name: 'Filete a la parrilla', desc: 'Corte premium', price: '$18', img: 'https://picsum.photos/seed/p4/400/250' }
]

export default function Menu() {
  return (
    <section id="menu" className="py-5">
      <div className="container">
        <h2 className="text-center mb-4">Nuestro Menú</h2>
        <div className="row g-4">
          {platos.map(p => (
            <div key={p.id} className="col-sm-6 col-md-4 col-lg-3">
              <MenuItem {...p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
