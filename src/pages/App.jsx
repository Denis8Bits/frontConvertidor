import { Convertidor } from "../components/convertidor/Convertidor.jsx"
import { Navbar } from "../components/navbar/Navbar.jsx"
import { Footer } from "../components/footer/footer.jsx"

export const App = () => {
  return (
    <div>
      <Navbar />
      <Convertidor />
      <Footer />
    </div>
  )
}
