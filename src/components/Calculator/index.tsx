import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, MessageSquare } from 'lucide-react';
import { PriceDisplay } from '../ui/PriceDisplay';
import { calculatePricing, generateWhatsAppLink, ServiceType, ManagementType } from '../../lib/pricing';
import { cn } from '../../lib/utils';
import { formatCurrency } from '../../lib/format';

export const Calculator: React.FC = () => {
  const [tipo, setTipo] = useState<ServiceType>('nacimiento');
  const [cantidad, setCantidad] = useState(1);
  const [gestion, setGestion] = useState<ManagementType>('unknown');

  const pricing = useMemo(() => 
    calculatePricing(tipo, cantidad, gestion), 
  [tipo, cantidad, gestion]);

  const priceDisplay = useMemo(() => {
    if (pricing.min && pricing.max) {
      return `${formatCurrency(pricing.min)} — ${formatCurrency(pricing.max)}`;
    }
    return formatCurrency(pricing.total);
  }, [pricing]);

  const waLink = useMemo(() => 
    generateWhatsAppLink(tipo, cantidad, priceDisplay),
  [tipo, cantidad, priceDisplay]);

  const handleLeadAndWhatsApp = async () => {
    // Simulate lead capture API call
    try {
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tipo, cantidad, gestion, total: pricing.total })
      });
    } catch (e) {
      console.log('Lead capture simulation active');
    }

    // Open WhatsApp
    window.open(waLink, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="cotizador" className="section-container">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-12">
          <span className="text-gold text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Herramienta Profesional</span>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Cotizador Digital PUENTE LEGAL</h2>
          <p className="text-white/60 max-w-2xl mx-auto font-light">
            Obtenga un presupuesto instantáneo con descuentos por volumen. 
            Verificamos sus documentos en menos de 2 horas tras su solicitud.
          </p>
        </div>

        <div className="bg-navy-light/50 border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl backdrop-blur-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Documento</label>
              <div className="relative">
                <select 
                  value={tipo}
                  onChange={(e) => setTipo(e.target.value as ServiceType)}
                  className="select-base"
                >
                  <option value="nacimiento">RC Nacimiento</option>
                  <option value="matrimonio">RC Matrimonio</option>
                  <option value="defuncion">RC Defunción</option>
                  <option value="antecedentes">Antecedentes</option>
                  <option value="visas">Visa de Turismo</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gold">
                  <ChevronRight size={16} className="rotate-90" />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Cantidad de Personas</label>
              <input 
                type="number" 
                min="1"
                value={cantidad}
                onChange={(e) => setCantidad(Math.max(1, parseInt(e.target.value) || 1))}
                className="input-base"
              />
            </div>

            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-widest text-gold font-bold ml-1">Estado del Trámite</label>
              <div className="relative">
                <select 
                  value={gestion}
                  onChange={(e) => setGestion(e.target.value as ManagementType)}
                  disabled={tipo === 'antecedentes' || tipo === 'visas'}
                  className={`select-base ${tipo === 'antecedentes' || tipo === 'visas' ? 'opacity-30' : ''}`}
                >
                  <option value="unknown">No lo sé (PUENTE LEGAL valida)</option>
                  <option value="digital">Digital / Apostillado</option>
                  <option value="fisico">Físico / Sin Apostillar</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gold">
                  <ChevronRight size={16} className="rotate-90" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 p-6 md:p-12 bg-white/[0.03] border border-gold/20 rounded-3xl shadow-inner-gold">
            <div className="flex-1 w-full min-w-0">
              <PriceDisplay 
                price={priceDisplay} 
                sizeClass="text-[40px] sm:text-[48px] md:text-[56px]" 
                label="Resultado Estimado"
                centered={false}
                note="* Confirmamos disponibilidad y precio final en menos de 120 minutos."
              />
              
              <AnimatePresence>
                {pricing.discount > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 inline-flex items-center gap-2 bg-gold/15 text-gold text-[11px] font-bold px-4 py-2 rounded-lg border border-gold/30 uppercase tracking-widest shadow-lg shadow-gold/10"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                    Ahorro del {Math.round(pricing.discount * 100)}% por volumen incluido
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex flex-col gap-5 w-full lg:w-[280px]">
              <button 
                onClick={handleLeadAndWhatsApp}
                className="btn-primary w-full py-6 flex flex-col items-center justify-center gap-2 group relative overflow-hidden"
              >
                <div className="flex items-center gap-3">
                  <MessageSquare size={20} className="group-hover:scale-110 transition-transform" />
                  <span className="font-bold text-sm tracking-widest uppercase">Solicitar por WhatsApp</span>
                </div>
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
              <div className="flex flex-col items-center gap-1">
                <span className="text-[10px] text-white/40 uppercase tracking-[3px] font-bold">Atención inmediata 24/7</span>
                <div className="w-8 h-[1px] bg-gold/30 mt-1" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
