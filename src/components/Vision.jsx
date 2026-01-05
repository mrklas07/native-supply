import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Shirt, Globe, Target } from 'lucide-react';

const Vision = () => {
  const pillars = [
    {
      id: "01",
      title: "HARDWARE",
      subtitle: "AUDIO & TECH",
      desc: "Herramientas de alta fidelidad para desconectar del ruido y conectar con el objetivo. La tecnología no es un lujo, es una extensión de tus sentidos.",
      icon: <Cpu size={24} />
    },
    {
      id: "02",
      title: "ARMOR",
      subtitle: "TECHNICAL APPAREL",
      desc: "Ropa diseñada para la jungla de concreto. Funcionalidad sobre tendencia. Creamos el uniforme para los operadores del día a día.",
      icon: <Shirt size={24} />
    },
    {
      id: "03",
      title: "NETWORK",
      subtitle: "THE CULTURE",
      desc: "Desde Aragua para el mundo. No construimos una base de clientes, construimos una red de aliados conectados por el mismo código.",
      icon: <Globe size={24} />
    }
  ];

  return (
    <div className="w-full bg-native-black py-24 relative overflow-hidden">
      {/* Fondo de rejilla sutil */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* HEADER DE LA SECCIÓN */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-native-silver/20 pb-8">
          <div>
            <span className="text-native-chrome font-mono text-xs tracking-widest mb-2 block">/// SYSTEM_BLUEPRINT</span>
            <h2 className="font-display text-4xl md:text-6xl text-white uppercase leading-none">
              OUR VISION
            </h2>
          </div>
          <p className="text-native-silver text-xs md:text-sm max-w-md text-right mt-4 md:mt-0 font-mono">
            ESTABLISHING A NEW STANDARD FOR <br />
            EQUIPMENT, AESTHETICS & FUNCTION.
          </p>
        </div>

        {/* GRID DE PILARES */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group border border-native-silver/20 bg-native-black p-8 hover:border-native-chrome/50 transition-colors duration-500 relative"
            >
              {/* Decoración de esquinas */}
              <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Target size={16} className="text-native-chrome" />
              </div>

              <div className="mb-6 text-native-silver/50 group-hover:text-native-chrome transition-colors">
                {item.icon}
              </div>

              <span className="text-4xl font-display text-native-silver/20 absolute bottom-4 right-4 group-hover:text-native-silver/10 transition-colors select-none">
                {item.id}
              </span>

              <h3 className="text-white font-display text-2xl mb-2">{item.title}</h3>
              <div className="text-[10px] bg-native-white/10 text-native-chrome inline-block px-2 py-1 mb-4 tracking-widest uppercase">
                {item.subtitle}
              </div>
              <p className="text-native-silver text-sm leading-relaxed text-justify">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* STATS DECORATIVOS ABAJO */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-native-silver/20 pt-8 opacity-50">
           <div>
              <span className="block text-[10px] text-native-silver tracking-widest">ORIGIN</span>
              <span className="text-white font-mono">VENEZUELA</span>
           </div>
           <div>
              <span className="block text-[10px] text-native-silver tracking-widest">EST</span>
              <span className="text-white font-mono">2024</span>
           </div>
           <div>
              <span className="block text-[10px] text-native-silver tracking-widest">SECTOR</span>
              <span className="text-white font-mono">TECHWEAR</span>
           </div>
           <div>
              <span className="block text-[10px] text-native-silver tracking-widest">STATUS</span>
              <span className="text-white font-mono text-emerald-500">SCALING</span>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Vision;