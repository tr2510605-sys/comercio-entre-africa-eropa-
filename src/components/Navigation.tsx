import { memo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Globe, ShoppingBag, Users, Info, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';

const navItems = [
  { name: 'Inicio', path: '/', icon: Globe },
  { name: 'Mercado', path: '/mercado', icon: ShoppingBag },
  { name: 'Colaborar', path: '/colaborar', icon: Users },
  { name: 'Recursos', path: '/recursos', icon: Info },
];

export const Navigation = memo(() => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-cream/80 backdrop-blur-md border-b border-brand-olive/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-brand-olive rounded-full flex items-center justify-center text-brand-cream transition-transform group-hover:rotate-12">
              <Globe size={24} />
            </div>
            <span className="font-serif text-2xl font-semibold tracking-tight text-brand-olive">
              AfroEuro <span className="text-brand-earth">Connect</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "text-sm font-medium tracking-wide uppercase transition-colors hover:text-brand-earth",
                  location.pathname === item.path ? "text-brand-olive underline underline-offset-8" : "text-slate-500"
                )}
              >
                {item.name}
              </Link>
            ))}
            <button className="bg-brand-olive text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-brand-earth transition-colors shadow-lg shadow-brand-olive/20">
              Unirse
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-brand-olive" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <motion.div
        initial={false}
        animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        className="md:hidden overflow-hidden bg-brand-cream border-b border-brand-olive/10"
      >
        <div className="px-4 pt-2 pb-6 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-3 py-3 rounded-xl text-brand-olive hover:bg-brand-olive/5"
            >
              <item.icon size={20} />
              <span className="font-medium">{item.name}</span>
            </Link>
          ))}
          <button className="w-full mt-4 bg-brand-olive text-white py-3 rounded-xl font-medium">
            Unirse a la Red
          </button>
        </div>
      </motion.div>
    </nav>
  );
});
