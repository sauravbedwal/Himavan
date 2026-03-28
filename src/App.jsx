import { useState } from 'react'
import './App.css'
import Header from './components/header/Header'
import Home1 from './components/home1/Home1'
import Home2 from './components/home2/Home2'
import AuditDetails from './components/audit/AuditDetails'
import Process from './components/process/Process'
import Pricing from './components/pricing/Pricing'
import Footer from './components/footer/Footer'

function App() {
  return (
    <>
      <Header />
      <Home1 />
      <Home2 />
      <AuditDetails />
      <Process />
    <div className="footer-pricing-wrapper">
      <Pricing />
      <Footer />
    </div>
    </>
  )
}

export default App
