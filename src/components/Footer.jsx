import React from 'react';
import { Instagram, Twitter, Mail } from 'lucide-react';

const Footer = () => {
  return (
    // CAMBIO: Quité 'border-t border-native-silver/10'. Ahora es negro puro unido al fondo.
    <footer className="w-full bg-native-black">
      
      <div className="max-w-7xl mx-auto pt-10 pb-10 px-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
        
        {/* Lado Izquierdo: Marca */}
        <div>
          <h2 className="font-display text-4xl text-white font-bold tracking-tighter mb-2">
            NATIVE
          </h2>
          <p className="font-sans text-native-silver text-xs tracking-[0.2em] uppercase max-w-xs">
            Designing the uniform for the modern creator. <br/> Based in the Future.
          </p>
        </div>

        {/* Lado Derecho: Redes y Legal */}
        <div className="flex flex-col items-start md:items-end gap-6">
          <div className="flex gap-6 text-native-silver">
            <a href="https://www.instagram.com/native_raw?igsh=ZGdwNnZ6YWpkd2Q1" className="hover:text-native-chrome transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-native-chrome transition-colors"><Twitter size={20} /></a>
            <a href="#" className="hover:text-native-chrome transition-colors"><Mail size={20} /></a>
          </div>

          <div className="text-native-silver/40 text-[10px] font-sans tracking-widest uppercase text-right">
            © 2025 NATIVE STUDIOS. <br /> ALL RIGHTS RESERVED.
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;