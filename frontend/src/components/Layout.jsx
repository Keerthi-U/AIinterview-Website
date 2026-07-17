import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'
import Preloader from './Preloader'

export default function Layout() {
  const { pathname } = useLocation()

  // Close the profile dropdown on navigation.
  useEffect(() => {
    const handler = () => document.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    handler()
  }, [pathname])

  return (
    <>
      <Preloader />
      <ScrollToTop />
      <Navbar />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
