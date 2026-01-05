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
    { name: 'VISION', id: 'vision' }, // <--- AHORA SÍ FUNCIONA
    { name: 'DROP', id: 'drop' },
  ];

  // Función Maestra de Navegación
  const handleNavigation = (id) => {
    setIsOpen(false);
    if (!id) return;

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
        className="fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-12 flex justify-between items-center mix-blend-difference text-native-chrome"
      >
        <button 
          onClick={() => handleNavigation('origin')} 
          className="font-display font-bold text-xl tracking-tighter cursor-pointer hover:opacity-80 transition-opacity"
        >
          NATIVE
        </button>

        <div className="hidden md:flex space-x-12">
          {links.map((link) => (
            <button 
              key={link.name} 
              onClick={() => handleNavigation(link.id)}
              className={`font-sans text-xs tracking-[0.2em] transition-colors relative group hover:text-white cursor-pointer`}
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-native-chrome transition-all duration-300 group-hover:w-full"></span>
            </button>
          ))}
        </div>

        <div className="flex items-center">
          <button onClick={() => setIsOpen(true)} className="md:hidden text-native-chrome">
            <Menu size={24} />
          </button>

          <button 
            onClick={() => navigate('/dashboard')}
            className="hidden md:block px-6 py-2 border border-native-silver/30 text-[10px] tracking-[0.2em] hover:bg-native-chrome hover:text-native-black transition-all duration-300"
          >
            CONNECT
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 bg-native-black z-[60] flex flex-col justify-center items-center"
          >
            <button onClick={() => setIsOpen(false)} className="absolute top-8 right-8 text-native-chrome">
              <X size={32} />
            </button>

            <div className="flex flex-col space-y-8 text-center">
              {links.map((link, index) => (
                <motion.button
                  key={link.name}
                  onClick={() => handleNavigation(link.id)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + (index * 0.1) }}
                  className="font-display text-4xl transition-colors tracking-tight text-native-chrome hover:text-white"
                >
                  {link.name}
                </motion.button>
              ))}
              
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                onClick={() => navigate('/dashboard')}
                className="mt-8 px-8 py-3 border border-native-silver/30 text-xs tracking-[0.2em] text-native-chrome hover:bg-native-chrome hover:text-native-black transition-all duration-300"
              >
                ENTER SYSTEM
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;