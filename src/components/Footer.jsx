// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer id="contacto" className="bg-dark text-white py-4">
      <div className="container text-center">
        <p className="mb-1">© {new Date().getFullYear()} Mi Restaurante</p>
        <div>
          <a href="#" className="text-white me-2">Facebook</a>
          <a href="#" className="text-white me-2">Instagram</a>
          <a href="#" className="text-white">Twitter</a>
        </div>
      </div>
    </footer>
  )
}
