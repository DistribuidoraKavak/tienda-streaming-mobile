import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Grid, ShoppingBag, Headphones, X, Check, ExternalLink, ChevronRight } from 'lucide-react';
import { PRODUCTS } from './data'; // Asumiendo que guardaste el JSON anterior en data.js o lo pegas arriba

// --- CONFIGURACIÓN DE NEGOCIO ---
const WHATSAPP_NUMBER = "5215555555555"; // Reemplaza con tu número real
const CURRENCY = "USD";

// --- COMPONENTES UI ---

const BottomNav = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Inicio' },
    { id: 'catalog', icon: Grid, label: 'Catálogo' },
    { id: 'orders', icon: ShoppingBag, label: 'Pedidos' },
    { id: 'support', icon: Headphones, label: 'Soporte' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 pb-safe pt-2 px-2 z-40">
      <div className="flex justify-around items-center h-16">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center w-full space-y-1 transition-colors duration-200 ${
                isActive ? 'text-indigo-400' : 'text-slate-500'
              }`}
            >
              <tab.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{tab.label}</span>
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-1 w-1 h-1 bg-indigo-400 rounded-full"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const ProductCard = ({ product, onClick }) => (
  <motion.div
    whileTap={{ scale: 0.96 }}
    onClick={() => onClick(product)}
    className="bg-slate-900 rounded-2xl p-4 flex flex-col items-center text-center border border-slate-800 shadow-lg relative overflow-hidden"
  >
    {/* Fondo decorativo sutil */}
    <div className={`absolute top-0 left-0 w-full h-24 ${product.bg} opacity-20 blur-xl`} />
    
    <div className="relative z-10 w-16 h-16 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center mb-3 shadow-xl">
       {/* Usamos img para simular logos reales, fallback a texto */}
       <img src={product.image} alt={product.name} className="w-10 h-10 object-contain" onError={(e) => e.target.style.display='none'} />
    </div>
    
    <h3 className="font-bold text-slate-100 text-lg leading-tight mb-1">{product.name}</h3>
    <p className="text-slate-400 text-xs line-clamp-2 mb-3">{product.description}</p>
    
    <div className="mt-auto w-full">
      <div className={`text-xs font-bold py-2 px-4 rounded-xl ${product.bg} ${product.color} w-full`}>
        Ver Opciones
      </div>
    </div>
  </motion.div>
);

const ProductDrawer = ({ product, isOpen, onClose }) => {
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);

  // Resetear selecciones al abrir nuevo producto
  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0]);
      setSelectedOption(product.variants[0].options[0]);
    }
  }, [product]);

  const handleVariantChange = (variant) => {
    setSelectedVariant(variant);
    // Resetear opción temporal al cambiar variante para evitar inconsistencias
    setSelectedOption(variant.options[0]);
  };

  const generateWhatsAppLink = () => {
    if (!product || !selectedVariant || !selectedOption) return;
    
    const message = `Hola! 👋 Quiero contratar un servicio:\n\n` +
      `📦 *Servicio:* ${product.name}\n` +
      `👤 *Tipo:* ${selectedVariant.type}\n` +
      `⏳ *Tiempo:* ${selectedOption.time}\n` +
      `💰 *Total:* $${selectedOption.price} ${CURRENCY}\n\n` +
      `Quedo a la espera de los datos de pago.`;
      
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && product && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          
          {/* Bottom Sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 bg-slate-950 rounded-t-[30px] z-50 max-h-[85vh] overflow-y-auto border-t border-slate-800"
          >
            {/* Handle Bar */}
            <div className="w-full flex justify-center pt-4 pb-2" onClick={onClose}>
              <div className="w-12 h-1.5 bg-slate-700 rounded-full" />
            </div>

            <div className="p-6 pb-24">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl ${product.bg} flex items-center justify-center p-2`}>
                     <img src={product.image} className="w-full h-full object-contain" alt="" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">{product.name}</h2>
                    <span className="text-sm text-slate-400">{product.category}</span>
                  </div>
                </div>
                <button onClick={onClose} className="p-2 bg-slate-900 rounded-full text-slate-400">
                  <X size={20} />
                </button>
              </div>

              {/* Selector 1: TIPO DE CUENTA */}
              <div className="mb-6">
                <label className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3 block">
                  1. Elige el tipo
                </label>
                <div className="flex flex-col gap-3">
                  {product.variants.map((variant, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleVariantChange(variant)}
                      className={`relative p-4 rounded-xl border-2 text-left transition-all ${
                        selectedVariant?.type === variant.type
                          ? 'border-indigo-500 bg-indigo-500/10 text-white'
                          : 'border-slate-800 bg-slate-900 text-slate-400'
                      }`}
                    >
                      <span className="font-semibold">{variant.type}</span>
                      {selectedVariant?.type === variant.type && (
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-indigo-500 rounded-full p-1">
                          <Check size={12} className="text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Selector 2: TIEMPO (Dinámico según variante) */}
              {selectedVariant && (
                <div className="mb-8">
                  <label className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3 block">
                    2. Elige la duración
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedVariant.options.map((option, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedOption(option)}
                        className={`p-3 rounded-xl border-2 text-center transition-all flex flex-col items-center justify-center gap-1 ${
                          selectedOption?.time === option.time
                            ? 'border-indigo-500 bg-indigo-500/10 text-white'
                            : 'border-slate-800 bg-slate-900 text-slate-400'
                        }`}
                      >
                        <span className="text-sm font-medium">{option.time}</span>
                        <span className={`text-lg font-bold ${selectedOption?.time === option.time ? 'text-indigo-400' : 'text-slate-500'}`}>
                          ${option.price.toFixed(2)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Resumen y Botón de Acción */}
              <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">
                <div className="flex justify-between items-end mb-4">
                  <span className="text-slate-400 text-sm">Total a pagar:</span>
                  <div className="text-3xl font-bold text-white">
                    ${selectedOption?.price.toFixed(2) || '0.00'} <span className="text-sm text-slate-500">{CURRENCY}</span>
                  </div>
                </div>
                
                <button
                  onClick={generateWhatsAppLink}
                  disabled={!selectedOption}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 active:scale-95 transition-all text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 text-lg shadow-lg shadow-emerald-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Pedir por WhatsApp
                  <ExternalLink size={20} />
                </button>
                <p className="text-center text-xs text-slate-500 mt-3">
                  Se abrirá tu app de WhatsApp con el pedido listo.
                </p>
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// --- VISTAS SIMPLIFICADAS ---

const HomeView = ({ onProductClick }) => (
  <div className="p-4 space-y-6">
    {/* Hero Banner */}
    <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-6 text-white shadow-2xl shadow-indigo-900/50">
      <h1 className="text-2xl font-bold mb-2">Servicios Premium</h1>
      <p className="text-indigo-100 text-sm mb-4">Las mejores plataformas al mejor precio del mercado.</p>
      <button className="bg-white text-indigo-600 px-4 py-2 rounded-lg text-sm font-bold shadow-sm">
        Ver Ofertas
      </button>
    </div>

    {/* Section Header */}
    <div className="flex justify-between items-center">
      <h2 className="text-xl font-bold text-white">Más Populares</h2>
      <button className="text-indigo-400 text-sm font-medium flex items-center">
        Ver todo <ChevronRight size={16} />
      </button>
    </div>

    {/* Grid de Productos Populares (Limitado a 4) */}
    <div className="grid grid-cols-2 gap-4">
      {PRODUCTS.slice(0, 4).map(product => (
        <ProductCard key={product.id} product={product} onClick={onProductClick} />
      ))}
    </div>
  </div>
);

const CatalogView = ({ onProductClick }) => (
  <div className="p-4 pt-6">
    <h2 className="text-2xl font-bold text-white mb-6">Catálogo Completo</h2>
    <div className="grid grid-cols-2 gap-4 pb-20">
      {PRODUCTS.map(product => (
        <ProductCard key={product.id} product={product} onClick={onProductClick} />
      ))}
    </div>
  </div>
);

const PlaceholderView = ({ title }) => (
  <div className="flex flex-col items-center justify-center h-[70vh] text-slate-500">
    <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center mb-4">
       <Headphones size={32} />
    </div>
    <h2 className="text-xl font-bold text-white mb-2">{title}</h2>
    <p className="text-sm">Próximamente disponible.</p>
  </div>
);

// --- APP PRINCIPAL ---

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* Header Sticky */}
      <header className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white">
            D
          </div>
          <span className="font-bold text-lg tracking-tight text-white">DigiStore</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
           <span className="text-xs font-bold">👤</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="pb-24">
        {activeTab === 'home' && <HomeView onProductClick={setSelectedProduct} />}
        {activeTab === 'catalog' && <CatalogView onProductClick={setSelectedProduct} />}
        {activeTab === 'orders' && <PlaceholderView title="Mis Pedidos" />}
        {activeTab === 'support' && <PlaceholderView title="Soporte Técnico" />}
      </main>

      {/* Navegación Inferior */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Modal/Drawer de Producto */}
      <ProductDrawer 
        product={selectedProduct} 
        isOpen={!!selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />
    </div>
  );
}