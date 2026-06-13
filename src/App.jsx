
import Hero from './Component/Hero/Hero'
import Brands from './Component/Brands/Brands'
import Services from './Component/Service/Services'
import WhyUs from './Component/WhyUs/WhyUs'
import ReconAdvisor from './Component/Recon-AI/ReconAdvisor'
import ContactUs from './Component/ContactUs/ContactUs'
import Footer from './Component/Footer/Footer'
import Loader from './Component/Loader/Loader'
import { useState, useEffect } from 'react'

function App() {

    const [loading, setLoading] = useState(true)
    useEffect(() => {
      window.scrollTo(0, 0)
    }, [])
  return (
    <>
    {loading && <Loader onComplete={() => setLoading(false)} />}
    <div className="demo-container">
      <div className="hero-control">
        <Hero />
      </div>
      <div className="brands-control">
        <Brands />
      </div>
      <div className="service-control">
        <Services />
      </div>
      <div className="whyus-control">
        <WhyUs />
      </div>
      <div className="reconadvisor-control">
        <ReconAdvisor />
      </div>
      <div className="contactus-control">
        <ContactUs />
      </div>
      <div className="footer-control">
        <Footer/>
      </div>
    </div>
    </>
  )
}

export default App
