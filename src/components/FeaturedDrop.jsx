import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const FeaturedDrop = () => {
  const navigate = useNavigate();

  // Productos destacados (Mockup visual para el Home)
  const products = [
    {
      id: 1,
      category: "AUDIO",
      name: "Airpods Pro Gen 2",
      price: "$33.00",
      image: "https://techno-tronics.com/cdn/shop/files/AirPods-Gen-2-Giveaway-1000x600.jpg?v=1717993203", // Reemplaza con tus fotos reales luego
      tag: "BEST SELLER"
    },
    {
      id: 2,
      category: "CHARGER",
      name: "APPEL CHARGER 20W",
      price: "$13.00",
      image: "https://newage.mx/wp-content/uploads/2021/04/14832419_e483ab82-243f-4ea8-97be-eb5da827e8cc_1224x1632.jpg",
      tag: "APPEL "
    },
    {
      id: 3,
      category: "POWER",
      name: "MagSafe Battery Pack",
      price: "$20.00",
      image: "https://nextcell.com.ar/wp-content/uploads/2025/04/PL-19.jpg",
      tag: "ESSENTIAL"
    }
  ];

  return (
    <div className="w-full bg-native-midnight py-24 relative z-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header de la sección */}
        <div className="flex justify-between items-end mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl text-white uppercase tracking-tighter"
          >
            LATEST DROPS
          </motion.h2>
          
          <button 
            onClick={() => navigate('/dashboard')}
            className="hidden md:flex items-center gap-2 text-native-silver hover:text-white transition-colors text-xs tracking-[0.2em] font-bold"
          >
            VIEW ALL <ArrowRight size={14} />
          </button>
        </div>

        {/* Grid de Productos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              onClick={() => navigate('/dashboard')}
              className="group cursor-pointer"
            >
              {/* Tarjeta de Imagen */}
              <div className="relative aspect-[4/5] bg-native-white/5 rounded-sm overflow-hidden mb-6 border border-white/5 group-hover:border-native-silver/30 transition-all duration-500">
                {/* Tag Flotante */}
                <div className="absolute top-4 left-4 bg-native-midnight/80 backdrop-blur-md px-3 py-1 text-[10px] font-bold text-white tracking-widest border border-white/10">
                  {product.tag}
                </div>
                
                {/* Imagen con Zoom suave */}
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-80 group-hover:opacity-100"
                />

                {/* Overlay oscuro al hacer hover */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Info del Producto */}
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] text-native-steel tracking-[0.2em] block mb-1">{product.category}</span>
                  <h3 className="text-white font-sans font-bold text-lg leading-tight group-hover:text-native-silver transition-colors">
                    {product.name}
                  </h3>
                </div>
                <span className="text-white font-mono text-sm">{product.price}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Botón móvil (solo aparece en teléfonos) */}
        <div className="mt-12 flex justify-center md:hidden">
            <button 
            onClick={() => navigate('/dashboard')}
            className="px-8 py-4 border border-native-silver/30 text-xs tracking-[0.2em] text-white hover:bg-white hover:text-native-midnight transition-colors w-full"
          >
            VIEW ALL EQUIPMENT
          </button>
        </div>

      </div>
    </div>
  );
};

export default FeaturedDrop;