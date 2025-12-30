import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react'; // Iconos

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'ORIGIN', href: '#' },
    { name: 'RAW', href: '#' },
    { name: 'VISION', href: '#' },
    { name: 'DROP', href: '#' },
  ];

  return (
    <>
      {/* BARRA DE NAVEGACIÓN PRINCIPAL */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1, ease: "easeOut" }} // Entra después del Hero
        className="fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-12 flex justify-between items-center mix-blend-difference text-native-chrome"
      >
        {/* Logo Pequeño (Esquina Sup Izquierda) */}
        <div className="font-display font-bold text-xl tracking-tighter cursor-pointer">
          NATIVE
        </div>

        {/* Links Desktop (Ocultos en móvil) */}
        <div className="hidden md:flex space-x-12">
          {links.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="font-sans text-xs tracking-[0.2em] hover:text-white transition-colors relative group"
            >
              {link.name}
              {/* Línea decorativa al pasar el mouse */}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-native-chrome transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Botón Menú (Visible en Móvil) / Botón Acción (Visible en Desktop) */}
        <div className="flex items-center">
          <button 
            onClick={() => setIsOpen(true)}
            className="md:hidden text-native-chrome"
          >
            <Menu size={24} />
          </button>

          <button className="hidden md:block px-6 py-2 border border-native-silver/30 text-[10px] tracking-[0.2em] hover:bg-native-chrome hover:text-native-black transition-all duration-300">
            CONNECT
          </button>
        </div>
      </motion.nav>

      {/* MENÚ DE PANTALLA COMPLETA (MÓVIL) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 bg-native-black z-[60] flex flex-col justify-center items-center"
          >
            {/* Botón Cerrar */}
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-8 right-8 text-native-chrome"
            >
              <X size={32} />
            </button>

            {/* Links del Menú Móvil */}
            <div className="flex flex-col space-y-8 text-center">
              {links.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + (index * 0.1) }}
                  onClick={() => setIsOpen(false)}
                  className="font-display text-4xl text-native-chrome hover:text-white transition-colors tracking-tight"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;