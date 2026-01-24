import React from 'react';
import { motion } from 'framer-motion';

// --- ASSETS DE EJEMPLO (REEMPLAZAR CON LOS TUYOS LUEGO) ---
// Buscamos una mezcla de tech, moda oscura y naturaleza misteriosa.
const mediaItems = [
  // Tech en naturaleza
  { type: 'image', src: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop' }, // Audífonos en ambiente cálido/oscuro
  
  // Moda / Streetwear
  { type: 'image', src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop' }, // Moda minimalista
  // Naturaleza oscura / Frescura
  { type: 'image', src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1000&auto=format&fit=crop' }, // Naturaleza neblinosa
  // Gadgets
  { type: 'image', src: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop' }, // Reloj minimalista
 
];

// Duplicamos los ítems para asegurar el scroll infinito sin saltos
const doubledItems = [...mediaItems, ...mediaItems];

const HeroCarousel = ({ children }) => {
  return (
    <section id="origin" className="h-screen w-full relative overflow-hidden bg-native-midnight font-sans">
      
      {/* --- CAPA 1: EL CARRUSEL INFINITO (FONDO) --- */}
      <div className="absolute inset-0 z-0 flex items-center">
        <motion.div
          animate={{ x: ["0%", "-50%"] }} // Movemos la mitad del total (porque está duplicado)
          transition={{ 
            repeat: Infinity, 
            ease: "linear", 
            duration: 30 // Ajusta la velocidad aquí (más alto = más lento)
          }}
          className="flex gap-4 h-[80vh] md:h-full items-center opacity-60 grayscale-[30%]" // Un poco de gris y opacidad para que no compita con el texto
        >
          {doubledItems.map((item, index) => (
            <div key={index} className="flex-shrink-0 w-[300px] md:w-[500px] h-full relative rounded-sm overflow-hidden border border-native-silver/10">
              {item.type === 'image' ? (
                <img src={item.src} alt="Native content" className="w-full h-full object-cover" />
              ) : (
                <video src={item.src} autoPlay loop muted playsInline className="w-full h-full object-cover" />
              )}
              {/* Tinte azulado sobre las imágenes para unificar la paleta */}
              <div className="absolute inset-0 bg-native-midnight/40 mix-blend-color"></div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* --- CAPA 2: OVERLAY OSCURO Y RUNE (PARA LEER EL TEXTO) --- */}
      {/* Gradiente para que el centro sea más claro y los bordes oscuros */}
      <div className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-native-midnight/50 via-native-midnight/80 to-native-midnight"></div>
      {/* Ruido sutil y Runa de fondo (opcionales, si los quieres mantener) */}
      <div className="absolute inset-0 z-20 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>


      {/* --- CAPA 3: EL CONTENIDO DE TEXTO (Hijos) --- */}
      <div className="relative z-30 h-full w-full flex flex-col items-center justify-center px-4">
        {children}
      </div>
    </section>
  );
};

export default HeroCarousel;