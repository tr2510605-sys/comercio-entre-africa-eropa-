/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import Home from './pages/Home';
import Collaborate from './pages/Collaborate';
import Marketplace from './pages/Marketplace';

const Resources = () => (
  <div className="pt-32 text-center h-[80vh] flex flex-col items-center justify-center">
    <h1 className="font-serif text-5xl text-brand-olive">Recursos Estratégicos</h1>
    <p className="mt-4 text-slate-500">Guías intercontinentales, regulaciones y logística.</p>
  </div>
);

export default function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/mercado" element={<Marketplace />} />
            <Route path="/colaborar" element={<Collaborate />} />
            <Route path="/recursos" element={<Resources />} />
          </Routes>
        </main>
        
        <footer className="bg-slate-900 text-brand-cream py-20 mt-24">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <h2 className="font-serif text-3xl mb-6">AfroEuro Connect</h2>
              <p className="text-slate-400 font-light max-w-sm leading-relaxed">
                Empoderando la colaboración entre continentes a través de la tecnología, 
                la cultura y la transparencia comercial.
              </p>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-brand-earth mb-6">Plataforma</h3>
              <ul className="space-y-3 text-slate-400 font-light">
                <li><a href="#" className="hover:text-brand-cream transition-colors">Matchmaking IA</a></li>
                <li><a href="#" className="hover:text-brand-cream transition-colors">Catálogo Export</a></li>
                <li><a href="#" className="hover:text-brand-cream transition-colors">Verificación Socios</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-brand-earth mb-6">Legal</h3>
              <ul className="space-y-3 text-slate-400 font-light">
                <li><a href="#" className="hover:text-brand-cream transition-colors">Privacidad</a></li>
                <li><a href="#" className="hover:text-brand-cream transition-colors">Términos</a></li>
                <li><a href="#" className="hover:text-brand-cream transition-colors">FAQs</a></li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-medium uppercase tracking-[0.2em]">
            <p>&copy; 2026 AfroEuro Connect. Dakar - París - Madrid.</p>
            <div className="flex gap-8">
              <span>Linkedin</span>
              <span>Instagram</span>
              <span>Twitter</span>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
