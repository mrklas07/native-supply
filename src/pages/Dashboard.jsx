import React, { useState, useEffect } from 'react';
import Papa from 'papaparse';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, X, Trash2, ArrowRight, Copy, Check, ChevronDown, 
  ChevronRight, ChevronLeft, Upload, Image as ImageIcon 
} from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();
  
  // 1. CATEGORÍAS FIJAS
  const categories = ['ALL', 'AUDIFONOS', 'CARGADORES', 'BATTERY PACK'];
  
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // ESTADO DEL FORMULARIO EXTENDIDO
  const [checkoutForm, setCheckoutForm] = useState({ 
    name: '', 
    payment: 'pago_movil', 
    delivery: 'pickup_ipsfa',
    reference: '',     
    paymentProof: null 
  });

  const GOOGLE_SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTUk0lPZAiWH56WKL0z3uHRU36O-D60s_TGAn66xra-eSlqOFJGOwusYgdjdZxVsKhsZSVvXIFOsMkj/pub?output=csv";

  // --- CARGA DE DATOS ---
  useEffect(() => {
    Papa.parse(GOOGLE_SHEET_URL, {
      download: true, header: true,
      complete: (results) => {
        const valid = results.data.filter(i => i.name && i.price).map(i => ({
          ...i, price: Number(i.price), stock: Number(i.stock)
        }));
        setProducts(valid);
        setLoading(false);
      },
      error: () => setLoading(false)
    });
  }, []);

  // --- LOGICA HERO CARRUSEL ---
  const [currentSlide, setCurrentSlide] = useState(0);
  const featuredSlides = [
    { 
      id: 1, 
      subtitle: "IMMERSIVE AUDIO", 
      title: "SILENCE THE NOISE", 
      image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", 
      categoryTarget: "AUDIFONOS", 
      buttonText: "SHOP AUDIO" 
    },
    { 
      id: 2, 
      subtitle: "UNLIMITED POWER", 
      title: "NEVER DISCONNECT", 
      image: "https://images.pexels.com/photos/11035386/pexels-photo-11035386.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", 
      categoryTarget: "CARGADORES", 
      buttonText: "GET POWER" 
    },
    { 
      id: 3, 
      subtitle: "PORTABLE ENERGY", 
      title: "MAGSAFE READY", 
      image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=1000&auto=format&fit=crop", 
      categoryTarget: "BATTERY PACK", 
      buttonText: "VIEW PACKS" 
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => { setCurrentSlide((prev) => (prev + 1) % featuredSlides.length); }, 5000);
    return () => clearInterval(timer);
  }, []);

  // --- LOGICA DE CARRITO Y FILTRADO ---
  const filteredProducts = activeCategory === 'ALL' 
    ? products 
    : products.filter(p => p.category && p.category.toUpperCase().includes(activeCategory));

  const addToCart = (product) => { 
    if (!product) return; 
    if (cart.filter(i => i.id === product.id).length >= product.stock) return alert("MAX STOCK REACHED"); 
    setCart([...cart, product]); 
    setIsCartOpen(true); 
  };
  
  const removeFromCart = (idx) => setCart(cart.filter((_, i) => i !== idx));
  const total = cart.reduce((acc, i) => acc + i.price, 0);

  // --- MANEJO DE IMAGEN (PREVIEW) ---
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCheckoutForm({
        ...checkoutForm, 
        paymentProof: URL.createObjectURL(file) 
      });
    }
  };

  // --- PROCESAR ORDEN (WHATSAPP) ---
  const handleCheckout = (e) => {
    e.preventDefault();
    if (!checkoutForm.name || cart.length === 0) return;

    // Generador de ID
    const date = new Date();
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const randomSuffix = Math.floor(Math.random() * 1000);
    const orderId = `NTV-${day}${month}-${randomSuffix}`;

    const items = cart.map(i => `▫️ 1x ${i.name} ($${i.price})`).join('%0A');
    
    const msg = 
      `*NATIVE ORDER REQUEST*` +
      `%0A🆔 *ORDER ID:* ${orderId}` +
      `%0A👤 *CLIENT:* ${checkoutForm.name.toUpperCase()}` +
      `%0A` +
      `%0A📦 *CART:*` +
      `%0A${items}` +
      `%0A` +
      `%0A💰 *TOTAL:* $${total}` +
      `%0A` +
      `%0A💳 *METHOD:* ${checkoutForm.payment.toUpperCase().replace('_', ' ')}` +
      `%0A🔢 *REF:* ${checkoutForm.reference || 'PENDING'}` +
      `%0A🚚 *DELIVERY:* ${checkoutForm.delivery.toUpperCase().replace('_', ' ')}` +
      `%0A` +
      `%0A📸 *RECEIPT ATTACHED*` + 
      `%0A(Please send the image now)`;

    window.open(`https://wa.me/584124620795?text=${msg}`, '_blank');
  };

  const handleCopy = (text) => { navigator.clipboard.writeText(text); alert("COPIED"); };
  
  const paymentDetails = {
    pago_movil: { title: "PAGO MÓVIL", info: ["0412-462-0795", "25.827.720", "BNC / BDV"] },
    binance: { title: "BINANCE PAY", info: ["Pay ID: 280394518", "Kelvinlr1996@gmail.com"] },
    zinli: { title: "ZINLI", info: ["Kelvinlr34@gmail.com"] },
    cash: { title: "CASH", info: ["Payment on Pickup"] }
  };

  return (
    <div className="min-h-screen w-full bg-native-midnight text-native-white font-sans selection:bg-white selection:text-native-midnight">
      
      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 left-0 w-full z-40 px-6 py-4 flex justify-between items-center bg-native-midnight/80 backdrop-blur-md border-b border-white/5 transition-all">
        <div className="flex items-center gap-6">
          <button onClick={() => navigate('/')} className="group flex items-center gap-2">
            <div className="w-8 h-8 bg-white text-native-midnight flex items-center justify-center font-display font-bold rounded-sm group-hover:scale-90 transition-transform">N</div>
            <span className="font-display font-bold text-xl tracking-tighter hidden md:block">NATIVE</span>
          </button>
          <div className="hidden md:flex gap-6 ml-8">
            {categories.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)} className={`text-xs font-bold tracking-[0.2em] transition-colors relative ${activeCategory === cat ? 'text-white' : 'text-native-silver hover:text-white'}`}>
                {cat} {activeCategory === cat && <motion.div layoutId="underline" className="absolute -bottom-6 left-0 w-full h-[2px] bg-white" />}
              </button>
            ))}
          </div>
        </div>
        <button onClick={() => setIsCartOpen(true)} className="relative group p-2">
          <ShoppingBag size={24} className="text-white group-hover:text-native-silver transition-colors" />
          {cart.length > 0 && <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-white text-[9px] font-bold text-native-midnight shadow-glow">{cart.length}</span>}
        </button>
      </nav>

      {/* --- MAIN CONTENT --- */}
      <main className="pt-24 pb-20 px-4 md:px-12 max-w-7xl mx-auto">
        
        {/* HERO CARRUSEL (Solo en ALL) */}
        {activeCategory === 'ALL' && (
          <div className="w-full h-[50vh] md:h-[65vh] rounded-sm overflow-hidden relative mb-16 group bg-native-midnight border border-white/5">
            <AnimatePresence mode='wait'>
              <motion.div key={currentSlide} initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }} className="absolute inset-0 w-full h-full">
                <img src={featuredSlides[currentSlide].image} alt="Hero" className="w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-native-midnight via-native-midnight/20 to-transparent"></div>
              </motion.div>
            </AnimatePresence>
            <div className="absolute bottom-0 left-0 p-8 md:p-16 z-10 w-full md:w-2/3">
              <AnimatePresence mode='wait'>
                <motion.div key={currentSlide} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5, delay: 0.2 }}>
                  <span className="text-white/80 text-xs tracking-[0.3em] uppercase block mb-3 font-bold text-native-silver">{featuredSlides[currentSlide].subtitle}</span>
                  <h2 className="font-display text-4xl md:text-7xl text-white uppercase leading-none mb-8 drop-shadow-2xl">{featuredSlides[currentSlide].title}</h2>
                  <button onClick={() => setActiveCategory(featuredSlides[currentSlide].categoryTarget)} className="px-10 py-4 bg-white text-native-midnight font-bold text-xs tracking-[0.2em] hover:bg-native-silver transition-colors flex items-center gap-2">
                    {featuredSlides[currentSlide].buttonText} <ArrowRight size={14} />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="absolute bottom-8 right-8 flex gap-2 z-20">
              {featuredSlides.map((_, idx) => ( <div key={idx} className={`h-1 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-8 bg-white' : 'w-2 bg-white/30'}`} /> ))}
            </div>
          </div>
        )}

        {/* FILTROS MOVIL */}
        <div className="md:hidden flex gap-3 overflow-x-auto pb-6 mb-6 scrollbar-hide">
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} className={`flex-shrink-0 px-5 py-3 border text-xs font-bold tracking-widest rounded-sm transition-colors whitespace-nowrap ${activeCategory === cat ? 'bg-white text-native-midnight border-white' : 'border-white/10 text-native-silver bg-white/5'}`}>{cat}</button>
          ))}
        </div>

        {/* GRID PRODUCTOS */}
        {loading ? (
          <div className="h-40 flex justify-center items-center"><span className="animate-pulse tracking-widest text-xs font-mono">ESTABLISHING UPLINK...</span></div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-16">
            <AnimatePresence>
              {filteredProducts.length === 0 ? (
                <div className="col-span-full py-20 text-center opacity-50"><p className="tracking-widest text-xs">NO EQUIPMENT FOUND IN SECTOR '{activeCategory}'</p></div>
              ) : (
                filteredProducts.map((product) => (
                  <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key={product.id} className="group cursor-pointer flex flex-col gap-4" onClick={() => addToCart(product)}>
                    <div className="relative aspect-[4/5] bg-white/5 rounded-sm overflow-hidden border border-white/5 group-hover:border-white/20 transition-all">
                       {product.stock < 5 && product.stock > 0 && <span className="absolute top-2 right-2 text-[9px] bg-white text-black px-2 py-1 font-bold z-10">LOW STOCK</span>}
                       {product.stock === 0 && <span className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-xs font-bold tracking-widest z-10">SOLD OUT</span>}
                       <img src={product.image.startsWith('http') ? product.image : ''} alt={product.name} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"/>
                       <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
                          <span className="bg-white text-native-midnight px-6 py-3 text-[10px] font-bold tracking-widest translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-xl">QUICK ADD +</span>
                       </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="text-white font-bold text-sm uppercase leading-tight group-hover:text-native-silver transition-colors pr-4">{product.name}</h3>
                        <span className="text-white/80 font-mono text-sm">${product.price}</span>
                      </div>
                      <p className="text-native-silver text-[10px] tracking-widest mt-1">{product.category}</p>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      {/* --- CARRITO (DRAWER LATERAL) SCROLLEABLE --- */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setIsCartOpen(false)} className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50" />
            
            <motion.div 
                initial={{x:"100%"}} animate={{x:0}} exit={{x:"100%"}} transition={{type:"spring", damping:25}} 
                className="fixed top-0 right-0 h-full w-full md:w-[500px] bg-[#0A0A0A] z-[60] border-l border-white/10 flex flex-col shadow-2xl"
            >
              
              {/* Header Fijo */}
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-native-midnight shrink-0 z-10">
                <h2 className="font-display text-lg uppercase tracking-tighter text-white">YOUR BAG ({cart.length})</h2>
                <button onClick={() => setIsCartOpen(false)} className="hover:text-native-silver text-white"><X /></button>
              </div>

              {/* CONTENIDO SCROLLEABLE (Lista + Checkout) */}
              <div className="flex-1 overflow-y-auto">
                
                {/* Lista de Items */}
                <div className="p-6 space-y-6">
                    {cart.length === 0 ? (
                    <div className="py-20 flex flex-col items-center justify-center opacity-40">
                        <ShoppingBag size={48} className="mb-4 text-white" strokeWidth={1} />
                        <p className="text-xs tracking-widest text-white">BAG IS EMPTY</p>
                    </div>
                    ) : (
                    cart.map((item, idx) => (
                        <div key={idx} className="flex gap-4 items-center group">
                        <div className="w-16 h-20 bg-white/5 rounded-sm overflow-hidden flex-shrink-0 border border-white/5">
                            {item.image.startsWith('http') && <img src={item.image} className="w-full h-full object-cover"/>}
                        </div>
                        <div className="flex-1">
                            <h4 className="text-sm font-bold uppercase text-white">{item.name}</h4>
                            <p className="text-xs text-native-silver font-mono">${item.price}</p>
                        </div>
                        <button onClick={() => removeFromCart(idx)} className="text-native-silver hover:text-red-500 transition-colors"><Trash2 size={16}/></button>
                        </div>
                    ))
                    )}
                </div>

                {/* Formulario Checkout */}
                <div className="p-6 bg-white/5 border-t border-white/10 pb-20">
                    <div className="flex justify-between items-end mb-6">
                        <span className="text-xs tracking-widest text-native-silver">ESTIMATED TOTAL</span>
                        <span className="font-display text-2xl font-bold text-white">${total}</span>
                    </div>

                    <form onSubmit={handleCheckout} className="space-y-4">
                        {/* Nombre */}
                        <div className="space-y-1">
                            <label className="text-[9px] text-native-silver tracking-widest uppercase">Client Name</label>
                            <input type="text" required placeholder="ENTER YOUR NAME" onChange={e => setCheckoutForm({...checkoutForm, name: e.target.value})} className="w-full bg-native-midnight border border-white/10 p-3 text-xs text-white focus:border-white outline-none" />
                        </div>

                        {/* Pago */}
                        <div className="space-y-1">
                            <label className="text-[9px] text-native-silver tracking-widest uppercase">Payment Method</label>
                            <div className="relative">
                                <select className="w-full bg-native-midnight border border-white/10 p-3 text-xs text-white appearance-none outline-none cursor-pointer uppercase" onChange={e => setCheckoutForm({...checkoutForm, payment: e.target.value})}>
                                <option value="pago_movil">Pago Móvil (Bs)</option>
                                <option value="binance">Binance Pay (USDT)</option>
                                <option value="zinli">Zinli (USD)</option>
                                <option value="cash">Cash (Pickup)</option>
                                </select>
                                <ChevronDown className="absolute right-3 top-3 pointer-events-none text-native-silver" size={14} />
                            </div>
                        </div>

                        {/* Info y Capture */}
                        {checkoutForm.payment !== 'cash' && (
                            <div className="bg-native-midnight/80 border border-white/10 p-4 rounded-sm space-y-4">
                                <div>
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-[10px] font-bold text-white uppercase">{paymentDetails[checkoutForm.payment].title}</span>
                                    </div>
                                    {paymentDetails[checkoutForm.payment].info.map((line, i) => (
                                    <div key={i} className="flex justify-between items-center text-xs font-mono text-native-silver mb-1 group cursor-pointer" onClick={() => handleCopy(line)}>
                                        <span>{line}</span>
                                        <Copy size={12} className="opacity-0 group-hover:opacity-100 transition-opacity"/>
                                    </div>
                                    ))}
                                </div>

                                <div className="pt-2 border-t border-white/5 space-y-3">
                                    <div className="space-y-1">
                                        <label className="text-[9px] text-native-silver tracking-widest uppercase">Reference #</label>
                                        <input type="text" required placeholder="LAST 4 DIGITS" onChange={e => setCheckoutForm({...checkoutForm, reference: e.target.value})} className="w-full bg-native-midnight border border-white/10 p-2 text-xs text-white focus:border-white outline-none font-mono" />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-[9px] text-native-silver tracking-widest uppercase">Payment Receipt</label>
                                        <label className="flex items-center gap-3 w-full bg-native-midnight border border-dashed border-white/20 p-3 cursor-pointer hover:border-white/50 transition-colors group">
                                            <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                                            <div className="w-8 h-8 bg-white/5 flex items-center justify-center rounded-sm text-native-silver group-hover:text-white">
                                                {checkoutForm.paymentProof ? <ImageIcon size={16}/> : <Upload size={16}/>}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-[10px] font-bold text-white uppercase">{checkoutForm.paymentProof ? "IMAGE SELECTED" : "UPLOAD SCREENSHOT"}</span>
                                                <span className="text-[9px] text-native-silver">Click to browse</span>
                                            </div>
                                        </label>
                                        {checkoutForm.paymentProof && (
                                            <div className="w-full h-16 bg-white/5 mt-2 overflow-hidden rounded-sm relative border border-white/10">
                                                <img src={checkoutForm.paymentProof} className="w-full h-full object-cover opacity-80" alt="Preview"/>
                                                <div className="absolute inset-0 flex items-center justify-center"><Check size={20} className="text-green-500 drop-shadow-md"/></div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Logística */}
                        <div className="space-y-1 pt-2">
                            <label className="text-[9px] text-native-silver tracking-widest uppercase">Logistics</label>
                            <div className="relative">
                                <select className="w-full bg-native-midnight border border-white/10 p-3 text-xs text-white appearance-none outline-none cursor-pointer uppercase" onChange={e => setCheckoutForm({...checkoutForm, delivery: e.target.value})}>
                                <option value="pickup_ipsfa">Pickup (IPSFA/Galería)</option>
                                <option value="ridery">Ridery (Maracay)</option>
                                <option value="mrw_cod">MRW (National COD)</option>
                                </select>
                                <ChevronDown className="absolute right-3 top-3 pointer-events-none text-native-silver" size={14} />
                            </div>
                        </div>

                        {/* BOTÓN SUBMIT */}
                        <button 
                            disabled={cart.length === 0}
                            className="w-full bg-white text-native-midnight font-bold py-4 text-xs tracking-[0.2em] hover:bg-native-silver transition-colors flex items-center justify-center gap-2 mt-8 shadow-silver-glow mb-4"
                        >
                            CONFIRM & SEND ORDER <ArrowRight size={14} />
                        </button>
                    </form>
                </div>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Dashboard;