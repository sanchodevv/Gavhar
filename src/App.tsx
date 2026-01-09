import React, { useEffect } from 'react';
import { useStore } from './store/useStore';
import './i18n';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cart from './components/Cart';

function App() {
  const { language } = useStore();

  useEffect(() => {
    // Set document language for accessibility
    document.documentElement.lang = language;
  }, [language]);

  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <MenuSection />
      <About />
      <Contact />
      <Footer />
      <Cart />
    </div>
  );
}

export default App;