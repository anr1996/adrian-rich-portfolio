import { Outlet } from 'react-router'
import NavBar from './NavBar.tsx'
import Footer from './Footer.tsx'

export default function Layout() {
  return (
    <>
      <NavBar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
