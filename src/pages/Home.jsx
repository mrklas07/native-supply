import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Manifesto from '../components/Manifesto';
import Marquee from '../components/Marquee'; 
import Footer from '../components/Footer';
import BackgroundRune from '../components/BackgroundRune';
// IMPORTAMOS LA VISIÓN
import Vision from '../components/Vision'; 

const Home = () => {
  const navigate = useNavigate();
  const handleEnterSystem = () => navigate('/dashboard');

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.3 } } };
  const itemVariants = { hidden: { opacity: 0, y: 30, filter: 'blur(10px)' }, visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1.2 } } };

  return (
    <div className="min-h-screen w-full bg-native-black overflow-x-hidden relative selection:bg-native-chrome selection:text-native-black">
      <div className="noise-overlay"></div>
      
      {/* Navbar fijo arriba */}
      <Navbar />

      {/* --- SECCIÓN 1: ORIGIN (Inicio) --- */}
      <section id="origin" className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden">
        <BackgroundRune />
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="flex flex-col items-center relative z-10">
          <motion.h1 variants={itemVariants} className="font-display text-7xl md:text-[10rem] font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-native-chrome to-native-silver leading-none">
            NATIVE
          </motion.h1>
          <motion.p variants={itemVariants} className="mt-8 font-sans text-native-silver tracking-[0.4em] text-xs md:text-sm uppercase">Return to Origin</motion.p>
          <motion.div variants={itemVariants} className="mt-16">
            <button onClick={handleEnterSystem} className="group relative px-10 py-3 bg-transparent border border-native-silver/30 overflow-hidden transition-all duration-300 hover:border-native-chrome cursor-pointer">
              <div className="absolute inset-0 w-0 bg-native-chrome opacity-10 group-hover:w-full transition-all"></div>
              <span className="relative text-native-chrome font-sans text-[10px] md:text-xs tracking-[0.25em] uppercase group-hover:text-white transition-colors">Enter System</span>
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* --- SECCIÓN 2: RAW (Manifesto) --- */}
      <section id="raw">
        <Manifesto />
      </section>

      {/* --- SECCIÓN 3: VISION (NUEVA) --- */}
      <section id="vision">
        <Vision />
      </section>

      {/* Marquee como separador */}
      <Marquee />

      {/* --- SECCIÓN 4: DROP (Footer/Redes) --- */}
      <section id="drop">
        <Footer />
      </section>
    </div>
  );
};

export default Home;