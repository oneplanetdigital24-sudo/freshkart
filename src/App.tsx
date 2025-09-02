import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Aim from './components/Aim';
import Products from './components/Products';
import Partners from './components/Partners';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import EmailSetupBanner from './components/EmailSetupBanner';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <EmailSetupBanner />
      <Header />
      <Hero />
      <About />
      <Aim />
      <Products />
      <Partners />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;