// src/App.jsx
import NavbarComp from './components/NavbarComp'
import Hero from './components/Hero'
import Menu from './components/Menu'
import ReservationForm from './components/ReservationForm'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <NavbarComp />
      <main>
        <Hero />
        <Menu />
        <ReservationForm />
      </main>
      <Footer />
    </>
  )
}
