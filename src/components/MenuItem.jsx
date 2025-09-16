// src/components/MenuItem.jsx
export default function MenuItem({ name, desc, price, img }) {
  return (
    <div className="card h-100 shadow-sm">
      <img src={img} className="card-img-top" alt={name} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{name}</h5>
        <p className="card-text">{desc}</p>
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <strong>{price}</strong>
          <button className="btn btn-outline-primary btn-sm">Ordenar</button>
        </div>
      </div>
    </div>
  )
}
