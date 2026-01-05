import React, { useState, useEffect } from 'react';
import Papa from 'papaparse';
import { useNavigate } from 'react-router-dom'; // <--- IMPORTANTE: PARA QUE EL LOGOUT FUNCIONE
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, Package, Truck, CreditCard, LogOut, Copy, 
  Smartphone, Wallet, Globe, MapPin, X, Trash2, ShoppingCart, Send, Mail, Loader, Menu
} from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate(); // Hook para navegar
  const [activeTab, setActiveTab] = useState('overview');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  
  // --- ESTADO DE BASE DE DATOS ---
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const GOOGLE_SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTUk0lPZAiWH56WKL0z3uHRU36O-D60s_TGAn66xra-eSlqOFJGOwusYgdjdZxVsKhsZSVvXIFOsMkj/pub?output=csv";

  // --- CARGA DE DATOS ---
  useEffect(() => {
    const fetchInventory = () => {
      Papa.parse(GOOGLE_SHEET_URL, {
        download: true,
        header: true,
        complete: (results) => {
          const validData = results.data.filter(item => item.name && item.price);
          const formattedData = validData.map(item => ({
            ...item,
            price: Number(item.price),
            stock: Number(item.stock)
          }));
          setProducts(formattedData);
          setLoading(false);
        },
        error: (err) => {
          console.error("ERROR DB:", err);
          setLoading(false);
        }
      });
    };
    fetchInventory();
  }, []);

  const [checkoutForm, setCheckoutForm] = useState({
    name: '',
    payment: 'pago_movil',
    delivery: 'pickup_ipsfa'
  });

  // --- CARRITO ---
  const addToCart = (product) => {
    const itemsInCart = cart.filter(item => item.id === product.id).length;
    if (itemsInCart >= product.stock) {
      alert("INSUFFICIENT RESERVES");
      return;
    }
    setCart([...cart, product]);
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price, 0);
  };

  // --- LOGOUT SEGURO ---
  const handleLogout = () => {
    navigate('/');
  };

  // --- WHATSAPP ---
  const handleCheckout = (e) => {
    e.preventDefault();
    if (cart.length === 0) return alert("EMPTY");
    if (!checkoutForm.name) return alert("NAME REQUIRED");

    const total = calculateTotal();
    const itemsList = cart.map(item => `- ${item.name} ($${item.price})`).join('%0A');
    
    const message = `*--- NATIVE SUPPLY ORDER ---*%0A%0A` +
      `*OPERATOR:* ${checkoutForm.name}%0A` +
      `*PAYMENT:* ${checkoutForm.payment.toUpperCase()}%0A` +
      `*LOGISTICS:* ${checkoutForm.delivery.toUpperCase()}%0A%0A` +
      `*MANIFEST:*%0A${itemsList}%0A%0A` +
      `*TOTAL VALUE:* $${total}%0A%0A` +
      `-----------------------------%0A` +
      `Requesting stock confirmation.`;

    const phone = "584124620795"; 
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    alert(`COPIED: ${text}`); 
  };

  // --- RENDERIZADO ---
  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
            <header className="flex flex-col md:flex-row justify-between md:items-end border-b border-native-silver/10 pb-6 gap-4">
              <div>
                <h1 className="font-display text-3xl md:text-5xl text-white mb-2">COMMAND CENTER</h1>
                <p className="text-native-silver text-xs tracking-[0.2em]">SYSTEM STATUS: OPERATIONAL</p>
              </div>
              <div className="flex items-center gap-2 text-emerald-400 text-xs tracking-widest animate-pulse self-start md:self-auto">
                <div className="w-2 h-2 bg-emerald-400 rounded-full"></div> ONLINE
              </div>
            </header>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
               <div className="border border-native-silver/20 bg-native-black/50 p-4 md:p-6">
                  <h3 className="text-native-silver text-[10px] tracking-widest mb-1">CART</h3>
                  <div className="text-xl md:text-2xl font-display text-white">{cart.length} ITEMS</div>
               </div>
               <div className="border border-native-silver/20 bg-native-black/50 p-4 md:p-6">
                  <h3 className="text-native-silver text-[10px] tracking-widest mb-1">TOTAL</h3>
                  <div className="text-xl md:text-2xl font-display text-white">${calculateTotal()}</div>
               </div>
               <div className="border border-native-silver/20 bg-native-black/50 p-4 md:p-6">
                  <h3 className="text-native-silver text-[10px] tracking-widest mb-1">DB SIZE</h3>
                  <div className="text-xl md:text-2xl font-display text-white">{loading ? <Loader className="animate-spin" size={16}/> : products.length}</div>
               </div>
               <div className="border border-native-silver/20 bg-native-black/50 p-4 md:p-6">
                  <h3 className="text-native-silver text-[10px] tracking-widest mb-1">SUPPORT</h3>
                  <div className="text-xl md:text-xl font-display text-white">ONLINE</div>
               </div>
            </div>
          </motion.div>
        );

      case 'products':
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <header className="border-b border-native-silver/10 pb-6 flex flex-col md:flex-row justify-between md:items-end gap-4">
              <div>
                <h1 className="font-display text-3xl md:text-5xl text-white mb-2">SUPPLY DEPOT</h1>
                <p className="text-native-silver text-xs tracking-[0.2em]">AVAILABLE EQUIPMENT</p>
              </div>
              {/* Botón flotante móvil solo si es necesario, pero usaremos el sidebar */}
            </header>

            {loading ? (
              <div className="h-64 flex flex-col items-center justify-center text-native-chrome animate-pulse">
                <Loader className="animate-spin mb-4" />
                <span className="text-xs tracking-widest">CONNECTING TO SATELLITE...</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-20 md:pb-0">
                {products.map((product) => (
                  <div key={product.id} className="border border-native-silver/20 bg-native-white/5 p-6 flex flex-col justify-between group hover:border-native-chrome transition-colors relative">
                    
                    {/* Badges */}
                    {product.stock < 5 && product.stock > 0 && (
                      <div className="absolute top-0 right-0 bg-red-500/80 text-white text-[9px] px-2 py-1 font-bold tracking-widest">LOW: {product.stock}</div>
                    )}
                     {product.stock === 0 && (
                      <div className="absolute top-0 right-0 bg-native-silver text-black text-[9px] px-2 py-1 font-bold tracking-widest">SOLD OUT</div>
                    )}

                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <span className="text-[10px] bg-native-chrome text-native-black px-2 py-0.5 font-bold uppercase">{product.category}</span>
                        <span className="text-native-silver text-xs tracking-widest">${product.price}</span>
                      </div>
                      
                      <div className="h-40 mb-4 flex items-center justify-center overflow-hidden bg-black/20 rounded-sm">
                        {product.image.startsWith('http') ? (
                          <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                        ) : (
                          <span className="text-5xl">{product.image}</span>
                        )}
                      </div>

                      <h3 className="font-display text-xl text-white mb-1 leading-tight">{product.name}</h3>
                      <p className="text-[10px] text-native-silver tracking-widest mb-6 uppercase">{product.status}</p>
                    </div>
                    
                    <button 
                      onClick={() => addToCart(product)}
                      disabled={product.stock === 0}
                      className="w-full border border-native-silver/30 py-3 text-xs tracking-[0.2em] text-native-chrome hover:bg-native-chrome hover:text-native-black transition-all flex items-center justify-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed active:scale-95"
                    >
                      <Package size={14} /> {product.stock === 0 ? "LOCKED" : "ACQUIRE"}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        );

      case 'shipping': 
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <header className="border-b border-native-silver/10 pb-6">
              <h1 className="font-display text-3xl md:text-5xl text-white mb-2">LOGISTICS</h1>
              <p className="text-native-silver text-xs tracking-[0.2em]">DEPLOYMENT ZONES</p>
            </header>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {/* Tarjetas de envío optimizadas para móvil */}
              <div className="border border-native-silver/20 p-6 bg-native-black/50">
                <div className="flex items-center gap-3 mb-4 text-native-chrome"><Truck size={20} /><h3 className="font-display text-lg">NATIONAL</h3></div>
                <ul className="space-y-3 text-xs text-native-silver font-mono">
                  <li className="flex justify-between border-b border-native-silver/10 pb-2"><span>MRW</span><span className="text-white">COD</span></li>
                  <li className="flex justify-between border-b border-native-silver/10 pb-2"><span>DOMESA</span><span className="text-white">COD</span></li>
                  <li className="flex justify-between border-b border-native-silver/10 pb-2"><span>TEALCA</span><span className="text-white">COD</span></li>
                </ul>
              </div>
              <div className="border border-native-silver/20 p-6 bg-native-black/50">
                 <div className="flex items-center gap-3 mb-4 text-[#7A5AF8]"><MapPin size={20} /><h3 className="font-display text-lg text-white">RIDERY</h3></div>
                <p className="text-xs text-native-silver mb-4">Maracay & Surroundings. Rate calculated via App.</p>
                <div className="text-[10px] bg-native-chrome/10 text-native-chrome p-2 border border-native-chrome/20 text-center tracking-widest">SAME DAY</div>
              </div>
              <div className="border border-native-silver/20 p-6 bg-native-black/50">
                 <div className="flex items-center gap-3 mb-4 text-emerald-400"><Package size={20} /><h3 className="font-display text-lg text-white">PICKUP</h3></div>
                <ul className="space-y-3 text-xs text-native-silver">
                  <li className="block border-b border-native-silver/10 pb-1 mb-1">C.C. IPSFA (MARACAY)</li>
                  <li className="block border-b border-native-silver/10 pb-1 mb-1">C.C. GALERÍA PLAZA</li>
                  <li className="block">C.C. PARQUE ARAGUA</li>
                </ul>
              </div>
            </div>
          </motion.div>
        );

      case 'payments':
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <header className="border-b border-native-silver/10 pb-6">
              <h1 className="font-display text-3xl md:text-5xl text-white mb-2">FINANCIALS</h1>
              <p className="text-native-silver text-xs tracking-[0.2em]">GATEWAYS</p>
            </header>
            <div className="grid gap-4 max-w-2xl">
              
              {/* PAGO MÓVIL OPTIMIZADO */}
              <div className="border border-native-silver/20 p-4 md:p-6 bg-native-black/50 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-3 opacity-20"><Smartphone size={30} /></div>
                <h3 className="text-lg font-bold text-white mb-4">BS / PAGO MÓVIL</h3>
                <div className="text-xs font-mono text-native-silver space-y-4">
                  {/* Grid responsivo: 1 columna en móvil, 2 en desktop */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b border-native-silver/10 pb-4">
                    <div>
                        <span className="block opacity-50 text-[10px] mb-1">C.I. / ID</span>
                        <div className="flex items-center gap-2 bg-native-white/5 p-2 rounded">
                            <span className="text-white text-sm">25.827.720</span>
                            <button onClick={() => handleCopy('25827720')} className="ml-auto text-native-chrome"><Copy size={14}/></button>
                        </div>
                    </div>
                    <div>
                        <span className="block opacity-50 text-[10px] mb-1">PHONE</span>
                        <div className="flex items-center gap-2 bg-native-white/5 p-2 rounded">
                            <span className="text-white text-sm">0412-462-07-95</span>
                            <button onClick={() => handleCopy('04124620795')} className="ml-auto text-native-chrome"><Copy size={14}/></button>
                        </div>
                    </div>
                  </div>
                  <div>
                    <span className="block opacity-50 text-[10px] mb-1">BANKS</span>
                    <p className="text-white text-[10px] tracking-widest">BNC / BDV / BVC</p>
                  </div>
                </div>
              </div>

              {/* BINANCE OPTIMIZADO */}
              <div className="border border-native-silver/20 p-4 md:p-6 bg-native-black/50 relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-3 opacity-20 text-[#F3BA2F]"><Wallet size={30} /></div>
                <h3 className="text-lg font-bold text-white mb-4">BINANCE (USDT)</h3>
                <div className="text-xs font-mono text-native-silver space-y-4">
                  <div>
                    <span className="block opacity-50 text-[10px] mb-1">PAY ID</span>
                    <div className="flex items-center gap-2 bg-native-white/5 p-2 rounded">
                        <span className="text-white text-sm">280394518</span>
                        <button onClick={() => handleCopy('280394518')} className="ml-auto text-[#F3BA2F]"><Copy size={14}/></button>
                    </div>
                  </div>
                  <div>
                    <span className="block opacity-50 text-[10px] mb-1">EMAIL</span>
                    <div className="flex items-center gap-2 bg-native-white/5 p-2 rounded">
                        <span className="text-white text-xs md:text-sm break-all">Kelvinlr1996@gmail.com</span>
                        <button onClick={() => handleCopy('Kelvinlr1996@gmail.com')} className="ml-auto text-[#F3BA2F]"><Copy size={14}/></button>
                    </div>
                  </div>
                </div>
              </div>

               {/* ZINLI OPTIMIZADO */}
               <div className="border border-native-silver/20 p-4 md:p-6 bg-native-black/50 relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-3 opacity-20 text-[#6d1ed4]"><Globe size={30} /></div>
                <h3 className="text-lg font-bold text-white mb-4">ZINLI (USD)</h3>
                <div className="text-xs font-mono text-native-silver">
                  <div>
                    <span className="block opacity-50 text-[10px] mb-1">EMAIL</span>
                    <div className="flex items-center gap-2 bg-native-white/5 p-2 rounded">
                        <span className="text-white text-xs md:text-sm break-all">Kelvinlr34@gmail.com</span>
                        <button onClick={() => handleCopy('Kelvinlr34@gmail.com')} className="ml-auto text-[#6d1ed4]"><Copy size={14}/></button>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        );

      default: return null;
    }
  };

  return (
    <div className="min-h-screen w-full bg-native-black text-native-chrome flex relative overflow-hidden">
      <div className="noise-overlay"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      {/* SIDEBAR RESPONSIVE */}
      <aside className="w-16 md:w-64 border-r border-native-silver/10 bg-native-black/90 backdrop-blur-md flex flex-col justify-between relative z-20 h-screen sticky top-0 transition-all duration-300">
        
        {/* Logo */}
        <div className="p-4 md:p-6 flex items-center justify-center md:justify-start gap-4">
          <div className="w-8 h-8 bg-native-chrome rounded-sm flex items-center justify-center text-native-black font-bold font-display text-xl shrink-0">N</div>
          <span className="hidden md:block font-display font-bold tracking-widest text-lg">SYSTEM</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-2 md:px-4 py-8 space-y-2">
          {[
            { id: 'overview', icon: LayoutDashboard, label: "OVERVIEW" }, 
            { id: 'products', icon: Package, label: "SUPPLY" }, 
            { id: 'shipping', icon: Truck, label: "LOGISTICS" }, 
            { id: 'payments', icon: CreditCard, label: "FINANCE" }
          ].map((item) => (
            <button 
                key={item.id} 
                onClick={() => setActiveTab(item.id)} 
                className={`w-full flex items-center justify-center md:justify-start gap-4 px-2 md:px-4 py-3 text-xs tracking-widest transition-all duration-300 rounded md:rounded-none
                ${activeTab === item.id ? 'bg-native-chrome/10 text-native-chrome border-native-chrome md:border-r-2' : 'text-native-silver hover:bg-white/5 hover:text-white'}`}
            >
              <item.icon size={20} /> 
              <span className="hidden md:block">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Footer Sidebar (Cart & Logout) */}
        <div className="p-2 md:p-4 border-t border-native-silver/10 space-y-2">
          {/* Botón Carrito: En móvil solo icono + badge rojo */}
          <button 
            onClick={() => setIsCartOpen(true)} 
            className="w-full bg-native-chrome text-native-black py-3 px-0 md:px-4 flex items-center justify-center gap-2 font-bold tracking-widest text-xs hover:bg-white transition-colors relative rounded md:rounded-none"
          >
              <ShoppingCart size={18} /> 
              <span className="hidden md:inline">CARGO ({cart.length})</span>
              {/* Badge para móvil */}
              {cart.length > 0 && <span className="md:hidden absolute top-1 right-1 w-3 h-3 bg-red-600 rounded-full border border-native-black"></span>}
          </button>
          
          {/* Botón Salir: Funcional ahora */}
          <button 
            onClick={handleLogout}
            className="flex items-center justify-center md:justify-start gap-3 text-native-silver hover:text-red-400 transition-colors w-full px-0 md:px-4 py-2"
          >
            <LogOut size={20} /> 
            <span className="hidden md:block text-xs tracking-widest">EXIT</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-4 md:p-12 overflow-y-auto relative z-10 w-full">
        <AnimatePresence mode='wait'>{renderContent()}</AnimatePresence>
      </main>

      {/* --- CARGO MANIFEST (CARRITO) --- */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsCartOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm z-40" />
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 300, damping: 30 }} className="absolute top-0 right-0 h-full w-full md:w-[450px] bg-native-black border-l border-native-silver/20 z-50 flex flex-col shadow-2xl">
              
              {/* Header Carrito */}
              <div className="p-6 border-b border-native-silver/10 flex justify-between items-center bg-native-chrome/5">
                <div><h2 className="font-display text-2xl text-white">MANIFEST</h2><p className="text-[10px] text-native-silver tracking-[0.2em]">REVIEW & TRANSMIT</p></div>
                <button onClick={() => setIsCartOpen(false)} className="text-native-silver hover:text-white"><X /></button>
              </div>
              
              {/* Lista Items */}
              <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
                {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-native-silver/30 border-2 border-dashed border-native-silver/10"><Package size={48} className="mb-4 opacity-50"/><p className="text-xs tracking-widest">EMPTY</p></div>
                ) : (
                    cart.map((item, index) => (
                        <div key={index} className="flex justify-between items-center border border-native-silver/20 p-3 bg-native-white/5">
                            <div><h4 className="text-white font-bold text-xs md:text-sm">{item.name}</h4><span className="text-native-silver text-xs font-mono">${item.price}</span></div>
                            <button onClick={() => removeFromCart(index)} className="text-native-silver hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                        </div>
                    ))
                )}
              </div>

              {/* Footer Checkout */}
              <div className="p-6 border-t border-native-silver/10 bg-native-black pb-10 md:pb-6">
                <div className="flex justify-between items-end mb-6"><span className="text-native-silver text-xs tracking-widest">TOTAL</span><span className="text-native-chrome font-display text-3xl">${calculateTotal()}</span></div>

                <form onSubmit={handleCheckout} className="space-y-4">
                    <input type="text" required placeholder="YOUR NAME" className="w-full bg-transparent border-b border-native-silver/30 text-white py-2 text-sm focus:outline-none focus:border-native-chrome uppercase font-mono placeholder:text-native-silver/30" onChange={(e) => setCheckoutForm({...checkoutForm, name: e.target.value})} />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <select className="w-full bg-native-black border-b border-native-silver/30 text-white py-2 text-xs focus:outline-none focus:border-native-chrome uppercase font-mono" onChange={(e) => setCheckoutForm({...checkoutForm, payment: e.target.value})}>
                            <option value="pago_movil">PAGO MÓVIL</option>
                            <option value="binance">BINANCE</option>
                            <option value="zinli">ZINLI</option>
                            <option value="cash">CASH</option>
                        </select>
                        <select className="w-full bg-native-black border-b border-native-silver/30 text-white py-2 text-xs focus:outline-none focus:border-native-chrome uppercase font-mono" onChange={(e) => setCheckoutForm({...checkoutForm, delivery: e.target.value})}>
                             <optgroup label="PICKUP (ARAGUA)" className="bg-native-black">
                                <option value="pickup_ipsfa">C.C. IPSFA</option>
                                <option value="pickup_galeria">GALERÍA PLAZA</option>
                                <option value="pickup_parque">PARQUE ARAGUA</option>
                            </optgroup>
                            <optgroup label="DELIVERY" className="bg-native-black">
                                <option value="delivery_ridery">RIDERY</option>
                            </optgroup>
                            <optgroup label="ENVIOS (COD)" className="bg-native-black">
                                <option value="mrw_cod">MRW</option>
                                <option value="domesa_cod">DOMESA</option>
                                <option value="tealca_cod">TEALCA</option>
                            </optgroup>
                        </select>
                    </div>

                    <button type="submit" disabled={cart.length === 0} className="w-full bg-native-chrome text-native-black font-bold tracking-[0.2em] py-4 mt-4 flex items-center justify-center gap-2 hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"><Send size={16} /> TRANSMIT</button>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;