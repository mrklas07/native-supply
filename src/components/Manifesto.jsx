import React from 'react';
import { motion } from 'framer-motion';

const Manifesto = () => {
  return (
    <section className="w-full py-32 px-6 md:px-12 bg-native-black relative overflow-hidden">
      
      {/* Elemento decorativo de fondo (Línea vertical sutil) */}
      <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-native-silver/10"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* COLUMNA 1: TÍTULO GIGANTE */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-display text-5xl md:text-8xl font-bold text-native-chrome leading-[0.9]">
            RAW <br />
            INSTINCT.
          </h2>
          <div className="h-1 w-24 bg-native-silver/50 mt-8"></div>
        </motion.div>

        {/* COLUMNA 2: EL TEXTO (FILOSOFÍA) */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-sans text-native-silver text-sm md:text-lg leading-relaxed space-y-6"
        >
          <p>
            <span className="text-white font-bold">NATIVE</span> no sigue tendencias. Las crea desde cero. 
            En un mundo saturado de ruido y copias, elegimos el silencio del origen.
          </p>
          <p>
            Creemos que la respuesta no está afuera, sino en tu código fuente. 
            Somos la herramienta para los que construyen, los que arriesgan 
            y los que confían en su intuición antes que en las reglas.
          </p>
          <p className="text-native-chrome uppercase tracking-widest text-xs font-bold pt-4">
            // RETURN TO ORIGIN
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Manifesto;