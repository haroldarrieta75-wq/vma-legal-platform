import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Award, Clock } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[60vh] flex flex-col pt-12 md:pt-16 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-gold/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-navy-light/20 blur-[120px] rounded-full" />
      
      <div className="section-container relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl w-full flex flex-col items-center pt-4 md:pt-8"
        >
          <h1 className="text-5xl md:text-8xl font-serif text-white mb-8 leading-[1.1] text-center">
            Apostillas <br /> 
            <span className="italic text-gradient-gold">Sin Complicaciones</span>
          </h1>
          
          <p className="text-white/60 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto leading-relaxed text-center">
            Gestión experta de Registros Civiles y Antecedentes Penales. 
            Resultados garantizados para trámites internacionales desde cualquier parte del mundo.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="#cotizador" className="btn-primary">
              Iniciar Cotización
            </a>
            <a href="#servicios" className="btn-outline">
              Nuestros Servicios
            </a>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-white/5 pt-12">
            {[
              { icon: ShieldCheck, label: 'Garantía Legal', val: '100%' },
              { icon: Award, label: 'Eficiencia', val: '24h' },
              { icon: Clock, label: 'Experiencia', val: '15+ Años' }
            ].map((stat, i) => (
              <div key={i} className="space-y-1">
                <div className="text-gold flex flex-col items-center gap-2 mb-2">
                  <stat.icon size={20} />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-white/40">{stat.label}</span>
                </div>
                <div className="text-white font-serif text-2xl md:text-3xl">{stat.val}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
