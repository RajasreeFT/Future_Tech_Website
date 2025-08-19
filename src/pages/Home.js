import React from 'react'
import CompanyNavbar from '../components/CompanyNavbar'
import CompanyFooter from '../components/CompanyFooter'
import HeroSection from '../components/HeroSection'
import ServicesCards from '../components/ServicesCards'
import OlCircleCards from '../components/OlCircleCards'

const Home = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
        <CompanyNavbar />
        
        <main className="flex-grow-1">
          {/* Your page content goes here */}
          <HeroSection/>
          
          <ServicesCards/>
          <OlCircleCards/>
        </main>
        
        <CompanyFooter />
      </div>
  )
}

export default Home