import { motion } from 'motion/react';
import { ArrowRight, Plane, Building2, TrendingUp, Users, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-slate-900 border-b-8 border-brand-earth">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=2000"
            alt="Cooperación Transfronteriza"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-earth/20 border border-brand-earth/30 text-brand-earth text-xs font-bold uppercase tracking-widest mb-6">
              <Plane size={14} />
              Sénégal &bull; Costa de Marfil &bull; Mali &bull; Europa &bull; África
            </div>
            <h1 className="font-serif text-6xl md:text-8xl text-brand-cream leading-[0.9] mb-8">
              Cerrando Brechas, <br /> 
              <span className="italic text-brand-earth">Creando Futuro</span>
            </h1>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed font-light max-w-2xl">
              Facilitamos el comercio y la colaboración entre empresarios de dos continentes. 
              Calidad, cultura y elegancia sin fronteras.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/colaborar"
                className="inline-flex items-center gap-2 bg-brand-earth text-brand-cream px-8 py-4 rounded-full font-semibold hover:bg-brand-earth/90 transition-all hover:scale-105"
              >
                Empezar Colaboración <ArrowRight size={20} />
              </Link>
              <Link
                to="/mercado"
                className="inline-flex items-center gap-2 border-2 border-brand-cream/30 text-brand-cream px-8 py-4 rounded-full font-semibold hover:bg-brand-cream hover:text-slate-900 transition-all"
              >
                Ver Catálogo
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Decorative Element */}
        <div className="absolute right-0 bottom-0 top-0 w-1/3 hidden lg:block overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scale: 1.2 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            className="h-full w-full opacity-60 mix-blend-overlay rotate-12 flex items-center justify-center"
          >
             <GlobePattern className="w-[120%] text-brand-earth" />
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-brand-olive text-brand-cream py-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between gap-12 opacity-80">
            <div className="flex items-center gap-4">
               <Building2 size={32} />
               <div>
                 <p className="font-bold text-lg">500+</p>
                 <p className="text-xs uppercase tracking-tighter">Empresas Activas</p>
               </div>
            </div>
            <div className="flex items-center gap-4">
               <TrendingUp size={32} />
               <div>
                 <p className="font-bold text-lg">€2.5M</p>
                 <p className="text-xs uppercase tracking-tighter">Volumen Comercio</p>
               </div>
            </div>
            <div className="flex items-center gap-4">
               <Users size={32} />
               <div>
                 <p className="font-bold text-lg">24/7</p>
                 <p className="text-xs uppercase tracking-tighter">Soporte Estratégico</p>
               </div>
            </div>
            <button className="text-xs font-bold uppercase border border-brand-cream/30 px-6 py-3 rounded-full hover:bg-brand-cream hover:text-brand-olive transition-colors">
              Nuestros Orígenes
            </button>
          </div>
        </div>
      </section>

      {/* Featured Sections */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div 
            whileHover={{ y: -10 }}
            className="group relative h-[500px] rounded-[40px] overflow-hidden cursor-pointer"
          >
            <img 
              src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&q=80&w=1000" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              alt="Novedades Senegal"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-olive via-brand-olive/20 to-transparent" />
            <div className="absolute bottom-10 left-10 text-brand-cream">
              <p className="text-xs uppercase tracking-[0.3em] font-bold mb-2">Novedades de</p>
              <h2 className="font-serif text-5xl mb-6">Senegal</h2>
              <p className="max-w-md mb-8 text-brand-cream/80 leading-relaxed font-light">
                Artesanía, textiles y accesorios tradicionales. Hechos con pasión para un estilo único global.
              </p>
              <Link to="/mercado" className="inline-flex items-center gap-2 border border-brand-cream px-6 py-3 rounded-full group-hover:bg-brand-cream group-hover:text-brand-olive transition-all">
                Ver Colección <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -10 }}
            className="group relative h-[500px] rounded-[40px] overflow-hidden cursor-pointer"
          >
            <img 
              src="https://images.unsplash.com/photo-1571216332002-282d14330b62?auto=format&fit=crop&q=80&w=1000" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              alt="Moda Nigeria"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
            <div className="absolute bottom-10 left-10 text-brand-cream">
              <p className="text-xs uppercase tracking-[0.3em] font-bold mb-2">Diseño de</p>
              <h2 className="font-serif text-5xl mb-6 uppercase tracking-tighter">Nigeria</h2>
              <p className="max-w-md mb-8 text-brand-cream/80 leading-relaxed font-light">
                Innovación y cosmopolitismo africano. Alta costura y textiles vibrantes que conquistan el mundo.
              </p>
              <Link to="/mercado" className="inline-flex items-center gap-2 border border-brand-cream px-6 py-3 rounded-full group-hover:bg-brand-cream group-hover:text-slate-900 transition-all">
                Ver Colección <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function GlobePattern({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
      <path d="M50 2C50 2 65 20 65 50C65 80 50 98 50 98" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
      <path d="M50 2C50 2 35 20 35 50C35 80 50 98 50 98" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
      <line x1="2" y1="50" x2="98" y2="50" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
      <line x1="10" y1="30" x2="90" y2="30" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
      <line x1="10" y1="70" x2="90" y2="70" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
    </svg>
  );
}
