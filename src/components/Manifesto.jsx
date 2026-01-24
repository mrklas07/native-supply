import React from 'react';
import { motion } from 'framer-motion';

const Manifesto = () => {
  return (
    // Ajustamos el fondo a 'bg-native-midnight' para seguir la linea de diseño nueva
    <section className="w-full py-32 px-6 md:px-12 bg-native-midnight relative overflow-hidden">
      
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
          <h2 className="font-display text-5xl md:text-8xl font-bold text-white leading-[0.9]">
            RAW <br />
            INSTINCT.
          </h2>
          {/* Línea decorativa plateada */}
          <div className="h-1 w-24 bg-native-silver/50 mt-8"></div>
        </motion.div>

        {/* COLUMNA 2: EL NUEVO TEXTO (FILOSOFÍA DE LUJO & NATURALIDAD) */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-sans text-native-steel text-sm md:text-lg leading-relaxed space-y-6"
        >
          <p>
            <span className="text-white font-bold">NATIVE</span> no se trata de impresionar, se trata de conectar. 
            La verdadera sofisticación es invisible; no grita, simplemente funciona.
          </p>
          <p>
            En un mundo lleno de adornos innecesarios, volvemos a lo esencial. 
            Donde la tecnología deja de ser una máquina fría y comienza a sentirse orgánica. 
            Sin filtros. Sin excesos. Solo lo que se siente correcto.
          </p>
          <p className="text-white uppercase tracking-widest text-xs font-bold pt-4 opacity-80">
            // MADE TO FEEL RIGHT
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Manifesto;