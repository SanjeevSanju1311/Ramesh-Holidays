import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BookingWidget from './components/BookingWidget'
import PopularPackages from './components/PopularPackages'
import WhyChooseUs from './components/WhyChooseUs'
import Services from './components/Services'
import AvailableVehicles from './components/AvailableVehicles'
import Reviews from './components/Reviews'
import Contact from './components/Contact'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'
import './index.css'

function App() {
  return (
    <div className="app-container">
      <LoadingScreen />
      <Navbar />
      <main>
        <Hero />
        <BookingWidget />
        <PopularPackages />
        <WhyChooseUs />
        <Services />
        <AvailableVehicles />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
