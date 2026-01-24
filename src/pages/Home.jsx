import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

// Importación de Componentes
import Navbar from '../components/Navbar';
import Manifesto from '../components/Manifesto';
import Marquee from '../components/Marquee'; 
import Footer from '../components/Footer';
import Vision from '../components/Vision';
import HeroCarousel from '../components/HeroCarousel';
import FeaturedDrop from '../components/FeaturedDrop'; // <--- 1. IMPORTAMOS

const Home = () => {
  const navigate = useNavigate();
  const handleEnterSystem = () => navigate('/dashboard');

  const containerVariants = { 
    hidden: { opacity: 0 }, 
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.3, delayChildren: 0.5 } 
    } 
  };
  
  const itemVariants = { 
    hidden: { opacity: 0, y: 40, filter: 'blur(10px)' }, 
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)', 
      transition: { duration: 1.5, ease: "easeOut" } 
    } 
  };

  return (
    <div className="min-h-screen w-full relative selection:bg-native-white selection:text-native-midnight overflow-x-hidden">
      
      <Navbar />

      {/* HERO SECTION */}
      <HeroCarousel>
        <motion.div 
          variants={containerVariants} 
          initial="hidden" 
          animate="visible" 
          className="flex flex-col items-center text-center px-4"
        >
          <motion.h1 
            variants={itemVariants} 
            className="font-display text-6xl md:text-[10rem] font-bold tracking-tighter text-white leading-none drop-shadow-2xl mix-blend-overlay"
          >
            NATIVE
          </motion.h1>
          
          <motion.p 
            variants={itemVariants} 
            className="mt-6 font-sans text-native-silver tracking-[0.3em] text-xs md:text-sm uppercase font-bold flex items-center gap-4"
          >
            <span className="w-8 h-[1px] bg-native-silver/50 hidden md:block"></span>
            Made to Feel Right
            <span className="w-8 h-[1px] bg-native-silver/50 hidden md:block"></span>
          </motion.p>
          
          {/* 3. CAMBIO DE TEXTO DEL BOTÓN */}
          <motion.div variants={itemVariants} className="mt-16">
            <button 
              onClick={handleEnterSystem} 
              className="group relative px-12 py-4 bg-white/10 backdrop-blur-md border border-white/20 overflow-hidden shadow-silver-glow transition-all duration-500 cursor-pointer rounded-sm hover:scale-105 hover:bg-white hover:border-white"
            >
              <span className="relative font-display font-bold text-xs md:text-sm tracking-[0.2em] uppercase text-white group-hover:text-native-midnight transition-colors">
                EXPLORE COLLECTION
              </span>
            </button>
          </motion.div>

        </motion.div>
      </HeroCarousel>

      {/* 2. NUEVA SECCIÓN DE PRODUCTOS (FEATURED) */}
      <section id="featured">
        <FeaturedDrop />
      </section>

      {/* RESTO DE SECCIONES */}
      <section id="raw">
        <Manifesto />
      </section>

      <section id="vision">
        <Vision />
      </section>

      <Marquee />

      <section id="drop">
        <Footer />
      </section>
      
    </div>
  );
};

export default Home;