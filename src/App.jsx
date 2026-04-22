import { useState } from 'react'
import './index.css'
import Nav from './nav'
import Home from './home'
import Menu from './menu'
import FAQSection from './faqs'


 function App() {
  return (
  <div className="relative min-h-full text-white">
  <div
    className="absolute inset-0 bg-cover bg-center bg-fixed"
    style={{ backgroundImage: "url('/images/bg.jpg')" }}
  />
  <div className="absolute inset-0 bg-black/50" /> {/* darken a bit */}

  <div className="relative z-10">
    <Nav/>
    <Home/>
    <Menu/>
    <FAQSection/>
  </div>
</div>
  )
}

export default App;

