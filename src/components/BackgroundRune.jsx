import React from 'react';
import { motion } from 'framer-motion';

const BackgroundRune = () => {
  const chromeColor = "rgba(224, 229, 255, 1)"; 
  const silverColor = "rgba(163, 163, 163, 0.3)"; 

  // --- ANIMACIONES (Sin cambios) ---
  const drawVariant = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { duration: 2.5, ease: "easeInOut" },
        opacity: { duration: 1 }
      }
    }
  };

  const rotateVariant = (duration, direction = 1) => ({
    animate: {
      rotate: 360 * direction,
      transition: {
        duration: duration,
        ease: "linear",
        repeat: Infinity,
      }
    }
  });

  const pulseVariant = {
    animate: {
      opacity: [0.5, 0.8, 0.5],
      filter: [`drop-shadow(0 0 2px ${chromeColor})`, `drop-shadow(0 0 10px ${chromeColor})`, `drop-shadow(0 0 2px ${chromeColor})`],
      transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
    }
  };


  return (
    // --- CAMBIO DE POSICIÓN ---
    // Antes: -translate-x-1/3 (33% fuera)
    // Ahora: -translate-x-[15%] (Solo un 15% fuera)
    // Esto hace que la runa entre más hacia el centro de la pantalla.
    <div className="absolute top-1/2 -translate-y-1/2 left-0 -translate-x-[15%] md:-translate-x-[10%] w-[800px] h-[800px] pointer-events-none opacity-60 mix-blend-screen z-0">
      <motion.svg
        viewBox="0 0 800 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        initial="hidden"
        animate="visible"
        className="w-full h-full"
      >
        
        {/* --- CAPAS DE LA RUNA (Sin cambios) --- */}
        <motion.g variants={pulseVariant} animate="animate">
          <motion.path
            d="M400 250 L486.6 400 H313.4 L400 250Z"
            stroke={chromeColor}
            strokeWidth="2"
            variants={drawVariant}
          />
           <motion.path
            d="M400 200 V600"
            stroke={chromeColor}
            strokeWidth="3"
            strokeLinecap="round"
            variants={drawVariant}
          />
          <motion.circle
            cx="400"
            cy="400"
            r="60"
            stroke={chromeColor}
            strokeWidth="2"
            variants={drawVariant}
          />
        </motion.g>

        <motion.g variants={rotateVariant(60, -1)} animate="animate" style={{ originX: "400px", originY: "400px" }}>
          <motion.circle cx="400" cy="400" r="180" stroke={silverColor} strokeWidth="1" strokeDasharray="20 40" variants={drawVariant} />
          <motion.circle cx="400" cy="400" r="220" stroke={silverColor} strokeWidth="1" strokeDasharray="60 20" variants={drawVariant} transition={{delay: 0.5}}/>
        </motion.g>

        <motion.g variants={rotateVariant(120, 1)} animate="animate" style={{ originX: "400px", originY: "400px" }}>
          <motion.circle cx="400" cy="400" r="350" stroke={silverColor} strokeWidth="2" opacity="0.5" variants={drawVariant} transition={{delay: 1}} />
          <circle cx="750" cy="400" r="5" fill={chromeColor} />
          <circle cx="50" cy="400" r="5" fill={chromeColor} />
          <circle cx="400" cy="750" r="5" fill={chromeColor} />
        </motion.g>

        <motion.g 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 2 }}
        >
           <path d="M350 100 V300" stroke={silverColor} strokeWidth="1" strokeDasharray="5 10"/>
           <path d="M450 50 V250" stroke={silverColor} strokeWidth="1" strokeDasharray="5 10"/>
        </motion.g>
      </motion.svg>
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-native-chrome/10 rounded-full blur-[80px]"></div>
    </div>
  );
};

export default BackgroundRune;