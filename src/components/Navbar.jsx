import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const links = [
    { name: 'ORIGIN', id: 'origin' },
    { name: 'RAW', id: 'raw' },
    { name: 'VISION', id: 'vision' },
    { name: 'DROP', id: 'drop' },
  ];

  const handleNavigation = (id) => {
    setIsOpen(false);
    if (!id) return;
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => { const element = document.getElementById(id); if (element) element.scrollIntoView({ behavior: 'smooth' }); }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) { element.scrollIntoView({ behavior: 'smooth' }); }
    }
  };

  return (
    <>
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
        // Fondo semi-transparente Midnight Blue con borde sutil plateado
        className="fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-12 flex justify-between items-center bg-native-midnight/80 backdrop-blur-md border-b border-native-silver/10"
      >
        {/* LOGO: Cuadrado BLANCO con letra AZUL */}
        <button 
          onClick={() => handleNavigation('origin')} 
          className="flex items-center gap-3 group"
        >
          <div className="w-8 h-8 bg-white flex items-center justify-center font-display font-bold text-native-midnight text-lg rounded-sm transition-transform group-hover:rotate-90 duration-500">N</div>
          <span className="font-display font-bold text-xl tracking-tighter text-white hidden md:block">NATIVE</span>
        </button>

        {/* LINKS: Texto Gris Acero, Hover Blanco Brillante */}
        <div className="hidden md:flex space-x-12">
          {links.map((link) => (
            <button 
              key={link.name} 
              onClick={() => handleNavigation(link.id)}
              className={`font-sans text-xs tracking-[0.2em] transition-all duration-300 relative group cursor-pointer text-native-steel hover:text-white`}
            >
              {link.name}
              {/* Línea decorativa PLATA */}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-native-silver transition-all duration-500 group-hover:w-full"></span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button onClick={() => setIsOpen(true)} className="md:hidden text-native-white hover:text-native-silver transition-colors">
            <Menu size={24} />
          </button>

          {/* Botón CONNECT: Borde fino plateado, elegante */}
          <button 
            onClick={() => navigate('/dashboard')}
            className="hidden md:block px-6 py-2 border border-native-silver/20 text-[10px] tracking-[0.2em] text-native-white hover:bg-white hover:text-native-midnight transition-all duration-500"
          >
            CONNECT
          </button>
        </div>
      </motion.nav>

      {/* MENÚ MÓVIL: Fondo Midnight Blue */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: "-100%" }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: "-100%" }} transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 bg-native-midnight z-[60] flex flex-col justify-center items-center"
          >
            <button onClick={() => setIsOpen(false)} className="absolute top-8 right-8 text-native-white hover:text-native-silver transition-colors">
              <X size={32} />
            </button>
            <div className="flex flex-col space-y-8 text-center">
              {links.map((link, index) => (
                <motion.button
                  key={link.name}
                  onClick={() => handleNavigation(link.id)}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + (index * 0.1) }}
                  className="font-display text-4xl transition-colors tracking-tight text-native-white hover:text-native-silver"
                >
                  {link.name}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                onClick={() => navigate('/dashboard')}
                className="mt-8 px-10 py-4 bg-white text-native-midnight font-bold text-sm tracking-[0.2em] hover:scale-105 transition-transform duration-300"
              >
                EXPLORE COLLECTION
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;