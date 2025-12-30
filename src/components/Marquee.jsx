import React from 'react';
import { motion } from 'framer-motion';

const Marquee = () => {
  const marqueeText = "NATIVE  •  RAW INSTINCT  •  RETURN TO ORIGIN  •  FUTURE READY  •  ";
  const content = Array(4).fill(marqueeText).join(" ");

  return (
    <div className="w-full bg-native-black py-8 flex justify-center">
      
      {/* CAMBIO: Quité 'border-l' y 'border-r'. Ahora la caja es invisible. */}
      <div className="w-full max-w-7xl px-0 relative overflow-hidden mx-6 md:mx-12">
        
        {/* Máscaras de degradado (Se mantienen para el efecto de desvanecido) */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-native-black to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-native-black to-transparent z-10"></div>

        <motion.div 
          className="whitespace-nowrap flex"
          animate={{ x: [0, -1000] }} 
          transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
        >
          <h3 className="text-native-chrome font-display text-4xl md:text-6xl font-bold tracking-tight px-4">
            {content}
          </h3>
        </motion.div>

      </div>
    </div>
  );
};

export default Marquee;