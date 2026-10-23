import { Outlet } from "react-router-dom";
import Header from "./components/Header"
import Footer from "./components/Footer"

export default function Layout() {
  return (
    <div className="container">
      <Header />
      <main className="content">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}