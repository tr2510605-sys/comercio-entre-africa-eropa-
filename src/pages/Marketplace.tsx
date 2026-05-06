import { motion } from 'motion/react';
import { ShoppingBag, Search, Filter, ArrowRight } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Bolso de Cuero Artisanal',
    origin: 'Dakar, Senegal',
    price: '120 €',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=600',
    category: 'Accesorios'
  },
  {
    id: 2,
    name: 'Telas Wax Premium',
    origin: 'Bamako, Mali',
    price: '45 €/m',
    image: 'https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&q=80&w=600',
    category: 'Textiles'
  },
  {
    id: 3,
    name: 'Manteca de Karité Orgánica',
    origin: 'Norte de Ghana',
    price: '28 €',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=600',
    category: 'Cosmética'
  },
  {
    id: 4,
    name: 'Cesto Bolga Tradicional',
    origin: 'Bolgatanga, Ghana',
    price: '65 €',
    image: 'https://images.unsplash.com/photo-1594498653385-d5172c532c00?auto=format&fit=crop&q=80&w=600',
    category: 'Hogar'
  },
  {
    id: 5,
    name: 'Café Sidamo G4',
    origin: 'Sidamo, Etiopía',
    price: '22 €',
    image: 'https://images.unsplash.com/photo-1447933601403-0c668b7556ed?auto=format&fit=crop&q=80&w=600',
    category: 'Alimentación'
  },
  {
    id: 6,
    name: 'Especias de Zanzíbar',
    origin: 'Zanzíbar, Tanzania',
    price: '15 €',
    image: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&q=80&w=600',
    category: 'Alimentación'
  },
  {
    id: 7,
    name: 'Cacao Orgánico Fino',
    origin: 'Abiyán, Costa de Marfil',
    price: '12 €/kg',
    image: 'https://images.unsplash.com/photo-1559833442-f81d87e025f1?auto=format&fit=crop&q=80&w=600',
    category: 'Alimentación'
  },
  {
    id: 8,
    name: 'Tela Kita / Kenté',
    origin: 'Costa de Marfil',
    price: '95 €',
    image: 'https://images.unsplash.com/photo-1523450001312-faa4e2e31f07?auto=format&fit=crop&q=80&w=600',
    category: 'Textiles'
  },
  {
    id: 9,
    name: 'Miel de Djenné',
    origin: 'Djenné, Mali',
    price: '14 €',
    image: 'https://images.unsplash.com/photo-1587049333550-96bc16834547?auto=format&fit=crop&q=80&w=600',
    category: 'Alimentación'
  },
  {
    id: 10,
    name: 'Bogolán Tradicional',
    origin: 'Segú, Mali',
    price: '80 €',
    image: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=600',
    category: 'Textiles'
  }
];

export default function Marketplace() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <section className="mb-16">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-earth mb-4 block">Catálogo de Exportación</span>
              <h1 className="font-serif text-5xl md:text-6xl text-brand-olive tracking-tight">
                Portal de <span className="italic text-brand-earth">Comercio</span>
              </h1>
              <p className="mt-6 text-slate-500 text-lg font-light leading-relaxed">
                Productos seleccionados de alta calidad listos para el comercio transfronterizo entre África y Europa.
              </p>
            </div>
            <div className="flex gap-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Buscar productos..." 
                  className="pl-12 pr-6 py-4 bg-white border border-brand-olive/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-earth/20 min-w-[300px]"
                />
              </div>
              <button className="p-4 bg-white border border-brand-olive/10 rounded-2xl text-brand-olive hover:bg-brand-olive hover:text-white transition-all">
                <Filter size={20} />
              </button>
            </div>
          </div>
        </section>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white rounded-[32px] overflow-hidden shadow-xl shadow-brand-olive/5 border border-brand-olive/5"
            >
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-brand-olive">
                  {product.category}
                </div>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-serif text-2xl text-brand-olive">{product.name}</h3>
                  <span className="font-bold text-brand-earth">{product.price}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400 text-xs uppercase tracking-widest mb-6">
                  <ShoppingBag size={14} />
                  {product.origin}
                </div>
                <button className="w-full py-4 rounded-xl border border-brand-olive/10 text-brand-olive font-bold text-sm uppercase tracking-widest hover:bg-brand-olive hover:text-white transition-all flex items-center justify-center gap-2">
                  Ver Detalles <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <section className="mt-24 p-12 bg-slate-900 rounded-[40px] text-brand-cream text-center relative overflow-hidden">
           <div className="absolute inset-0 opacity-10">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20" />
           </div>
           <div className="relative z-10">
             <h2 className="font-serif text-4xl mb-6">¿Eres productor o exportador?</h2>
             <p className="max-w-xl mx-auto text-slate-400 font-light mb-10 leading-relaxed">
               Únete a nuestra red para digitalizar tu catálogo y conectar con compradores verificados en ambos continentes.
             </p>
             <button className="bg-brand-earth text-brand-cream px-10 py-4 rounded-full font-bold hover:scale-105 transition-transform">
               Registrar mi Empresa
             </button>
           </div>
        </section>
      </div>
    </div>
  );
}
