import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Send, Loader2, CheckCircle2, TrendingUp, ShieldCheck, HelpCircle } from 'lucide-react';
import { matchBusinessPartners } from '../lib/gemini';

interface MatchResult {
  strategy: string;
  partnerProfile: string;
  tips: string[];
}

export default function Collaborate() {
  const [profile, setProfile] = useState('');
  const [objective, setObjective] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<MatchResult | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);

    const data = await matchBusinessPartners(profile, objective);
    if (!data.error) {
      setResult({
        strategy: data.strategy || data["estrategia_entrada"],
        partnerProfile: data.partnerProfile || data["perfil_ideal_socio"],
        tips: data.tips || data["consejos_clave"] || []
      });
    }
    setIsLoading(false);
  };

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <h1 className="font-serif text-5xl md:text-6xl text-brand-olive mb-6 tracking-tight">
          Matchmaking <span className="italic text-brand-earth">Inteligente</span>
        </h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg font-light leading-relaxed">
          Utiliza nuestra inteligencia artificial para encontrar el socio ideal y diseñar tu estrategia de expansión entre continentes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Form Column */}
        <section>
          <div className="bg-white rounded-[32px] p-8 md:p-12 shadow-xl shadow-brand-olive/5 border border-brand-olive/10">
            <h2 className="text-2xl font-serif text-brand-olive mb-8 flex items-center gap-3">
              <Sparkles className="text-brand-earth" /> Tu Perfil de Negocio
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">
                  ¿Quién eres? (Empresa, Sector, Ubicación)
                </label>
                <textarea
                  required
                  value={profile}
                  onChange={(e) => setProfile(e.target.value)}
                  placeholder="Ej: Cooperativa textil de Dakar especializada en algodón orgánico..."
                  className="w-full bg-brand-cream/50 border border-brand-olive/10 rounded-2xl p-4 min-h-[120px] focus:outline-none focus:ring-2 focus:ring-brand-earth/20 focus:border-brand-earth transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">
                  ¿Cuál es tu objetivo internacional?
                </label>
                <textarea
                  required
                  value={objective}
                  onChange={(e) => setObjective(e.target.value)}
                  placeholder="Ej: Exportar prendas de diseño a boutiques de lujo en París y Madrid..."
                  className="w-full bg-brand-cream/50 border border-brand-olive/10 rounded-2xl p-4 min-h-[120px] focus:outline-none focus:ring-2 focus:ring-brand-earth/20 focus:border-brand-earth transition-all"
                />
              </div>

              <button
                disabled={isLoading}
                type="submit"
                className="w-full bg-brand-olive text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-brand-earth transition-all shadow-xl shadow-brand-olive/20 disabled:opacity-50"
              >
                {isLoading ? (
                  <> <Loader2 className="animate-spin" /> Analizando Mercado... </>
                ) : (
                  <> <Send size={20} /> Generar Estrategia Transfronteriza </>
                )}
              </button>
            </form>
          </div>
          
          <div className="mt-8 grid grid-cols-3 gap-4">
             <div className="p-4 bg-brand-olive/5 rounded-2xl text-center">
                <ShieldCheck className="mx-auto text-brand-olive mb-2" size={24} />
                <p className="text-[10px] font-bold uppercase text-brand-olive">Seguro</p>
             </div>
             <div className="p-4 bg-brand-olive/5 rounded-2xl text-center">
                <TrendingUp className="mx-auto text-brand-olive mb-2" size={24} />
                <p className="text-[10px] font-bold uppercase text-brand-olive">Escalable</p>
             </div>
             <div className="p-4 bg-brand-olive/5 rounded-2xl text-center">
                <HelpCircle className="mx-auto text-brand-olive mb-2" size={24} />
                <p className="text-[10px] font-bold uppercase text-brand-olive">Soporte</p>
             </div>
          </div>
        </section>

        {/* Results Column */}
        <section className="relative">
          <AnimatePresence mode="wait">
            {!result && !isLoading && (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex items-center justify-center text-center p-12 border-2 border-dashed border-brand-olive/20 rounded-[32px]"
              >
                <div>
                  <div className="w-20 h-20 bg-brand-olive/5 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Sparkles size={40} className="text-brand-olive/30" />
                  </div>
                  <h3 className="text-xl font-serif text-brand-olive mb-2">Esperando tu perfil</h3>
                  <p className="text-slate-400 font-light">Completa el formulario para obtener tu hoja de ruta personalizada.</p>
                </div>
              </motion.div>
            )}

            {isLoading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex items-center justify-center p-12"
              >
                <div className="space-y-4 w-full">
                  <div className="h-4 bg-brand-olive/10 rounded-full animate-pulse w-3/4" />
                  <div className="h-4 bg-brand-olive/10 rounded-full animate-pulse w-full" />
                  <div className="h-4 bg-brand-olive/10 rounded-full animate-pulse w-5/6" />
                  <div className="h-40 bg-brand-olive/5 rounded-3xl animate-pulse mt-8" />
                </div>
              </motion.div>
            )}

            {result && (
              <motion.div
                key="result"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-brand-olive text-brand-cream rounded-[32px] p-8 md:p-12 shadow-2xl"
              >
                <h2 className="text-3xl font-serif mb-8 border-b border-brand-cream/10 pb-4">Estrategia Recomendada</h2>
                
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-brand-earth mb-2">Entrada al Mercado</h3>
                    <p className="text-lg font-light leading-relaxed text-brand-cream/90">{result.strategy}</p>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-brand-earth mb-2">Perfil del Socio Ideal</h3>
                    <p className="text-lg font-light leading-relaxed text-brand-cream/90">{result.partnerProfile}</p>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-brand-earth mb-4">Consejos Clave</h3>
                    <ul className="space-y-4">
                      {result.tips.map((tip, i) => (
                        <li key={i} className="flex gap-3 items-start group">
                          <CheckCircle2 className="text-brand-earth shrink-0 mt-1 transition-transform group-hover:scale-110" size={20} />
                          <span className="text-brand-cream/80 font-light">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button className="mt-12 w-full border border-brand-cream/30 py-4 rounded-xl font-bold hover:bg-brand-cream hover:text-brand-olive transition-all uppercase tracking-widest text-xs">
                  Guardar Informe & Empezar Búsqueda
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}
