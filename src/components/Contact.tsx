import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2 } from 'lucide-react';

export const Contact: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simulate lead capture
    await new Promise(r => setTimeout(r, 1500));
    setStatus('success');
    
    // Reset after some time
    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <section id="contacto" className="section-container">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-stretch">
        <div className="space-y-8 flex flex-col justify-center text-center lg:text-left items-center lg:items-start">
          <div>
            <span className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 block">Contacto Prioritario</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 md:leading-tight">¿Tiene dudas <br className="hidden md:block" /><span className="italic text-gradient-gold">específicas?</span></h2>
            <p className="text-white/60 font-light leading-relaxed max-w-md mx-auto lg:mx-0 text-sm md:text-base">
              Si su caso requiere una atención especial o tiene documentos de gran antigüedad, 
              déjenos sus datos y le contactaremos de inmediato.
            </p>
          </div>

          <div className="space-y-6 w-full max-w-xs lg:max-w-none">
            <div className="flex items-center gap-4 group justify-center lg:justify-start">
              <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-gold group-hover:border-gold transition-colors">
                <Send size={20} />
              </div>
              <div>
                <div className="text-white/40 text-[10px] uppercase font-bold tracking-tighter">Email Directo</div>
                <div className="text-white font-medium">contacto@vmalegal.com</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-navy-light/30 border border-white/5 p-10 md:p-12 rounded-3xl relative overflow-hidden">
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-4"
              >
                <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center text-gold mb-4">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="text-2xl font-serif text-white">Solicitud Recibida</h3>
                <p className="text-white/60 max-w-xs mx-auto">
                  Un consultor legal revisará su información y le responderá en breve.
                </p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="text-gold text-xs font-bold uppercase tracking-widest mt-4"
                >
                  Enviar otro mensaje
                </button>
              </motion.div>
            ) : (
              <motion.form 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit} 
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] text-gold uppercase font-bold tracking-wider ml-1">Nombre Completo</label>
                    <input required type="text" placeholder="Ej. Juan Pérez" className="input-base" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-gold uppercase font-bold tracking-wider ml-1">Email</label>
                    <input required type="email" placeholder="juan@ejemplo.com" className="input-base" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-gold uppercase font-bold tracking-wider ml-1">Mensaje o Trámite</label>
                  <textarea required rows={4} placeholder="Describa brevemente su necesidad..." className="input-base resize-none" />
                </div>
                <button 
                  disabled={status === 'loading'}
                  type="submit" 
                  className="btn-primary w-full disabled:opacity-50 flex items-center justify-center gap-3"
                >
                  {status === 'loading' ? (
                    <div className="w-4 h-4 border-2 border-navy border-t-transparent rounded-full animate-spin" />
                  ) : 'Enviar Solicitud'}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
