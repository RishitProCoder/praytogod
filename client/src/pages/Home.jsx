import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import LogoCarousel from '../components/LogoCarousel' // ✅ added
import AiTools from '../components/AiTools'
import Testimonial from '../components/Testimonial'
import Plan from '../components/Plan'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <AiTools />
      <Testimonial />
      <Plan />
      <Footer />
    </>
  )
}

export default Home
