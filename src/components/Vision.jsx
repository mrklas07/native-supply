import React from 'react';
import { motion } from 'framer-motion';
import { Gem, Layers, Award } from 'lucide-react'; // Iconos de lujo (Gema, Capas, Premio)

const Vision = () => {
  const pillars = [
    {
      id: "01",
      title: "SIMPLICITY",
      desc: "Menos, pero mejor. Eliminamos lo innecesario para que solo quede lo esencial.",
      icon: <Layers size={24} />
    },
    {
      id: "02",
      title: "FUNCTION",
      desc: "Diseño que funciona. Cada pieza cumple un propósito claro en tu día a día.",
      icon: <Award size={24} />
    },
    {
      id: "03",
      title: "STANDARD",
      desc: "Calidad sin concesiones. Elevamos el nivel de lo que esperas de tu equipamiento.",
      icon: <Gem size={24} />
    }
  ];

  return (
    <div className="w-full py-32 md:py-40 border-t border-native-silver/10 relative">
      
      {/* Detalle decorativo sutil en el fondo (Brillo Azul) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-native-silver/50 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* TÍTULO ELEGANTE */}
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="text-native-steel text-xs tracking-[0.3em] uppercase block mb-4"
          >
            The Philosophy
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="font-display text-4xl md:text-6xl text-white uppercase tracking-tight"
          >
            PURE ESSENTIALS
          </motion.h2>
        </div>

        {/* GRID LIMPIO Y CENTRADO */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {pillars.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group flex flex-col items-center p-8 rounded-sm hover:bg-white/5 transition-all duration-500 border border-transparent hover:border-native-silver/20"
            >
              <div className="mb-6 text-native-silver group-hover:text-white transition-colors duration-500 group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                {item.icon}
              </div>

              <h3 className="font-sans font-bold text-xl text-white mb-4 tracking-wide">
                {item.title}
              </h3>

              <p className="text-native-steel text-sm leading-relaxed max-w-xs mx-auto font-sans">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Vision;