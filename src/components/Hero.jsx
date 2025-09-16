// src/components/Hero.jsx
export default function Hero() {
  // Si prefieres usar imagen local: coloca hero.jpg en /public y usa url('/hero.jpg')
  const bgUrl = "https://picsum.photos/1200/700?food"

  return (
    <section id="hero" className="hero d-flex align-items-center">
      <div className="container text-center hero-content">
        <h1 className="display-4 fw-bold">Bienvenido a Delicias</h1>
        <p className="lead mb-4">Sabores que enamoran — reserva tu mesa ahora</p>
        <a href="#reservas" className="btn btn-primary btn-lg">Reservar</a>
      </div>

      {/* background inline: lo mejor es controlar por CSS pero dejamos ejemplo dinámico */}
      <style>{`
        .hero {
          background-image: url(${bgUrl});
          background-size: cover;
          background-position: center;
          height: 70vh;
          position: relative;
        }
        .hero::before {
          content: "";
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.45);
        }
        .hero .hero-content { position: relative; z-index: 2; color: #fff; }
      `}</style>
    </section>
  )
}
