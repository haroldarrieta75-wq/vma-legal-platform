import React from 'react';
import { motion } from 'motion/react';
import { Search, FileText, Globe, CheckCircle } from 'lucide-react';

export const Process: React.FC = () => {
  const steps = [
    {
      icon: Search,
      title: 'Validación Inicial',
      desc: 'Analizamos sus documentos y el estado en el sistema para determinar la viabilidad inmediata.'
    },
    {
      icon: FileText,
      title: 'Gestión Documental',
      desc: 'Tramitamos copias físicas o digitales ante registradurías y notarías en todo el territorio.'
    },
    {
      icon: Globe,
      title: 'Apostilla Internacional',
      desc: 'Certificamos el documento ante la Cancillería para que sea válido en el país de destino.'
    },
    {
      icon: CheckCircle,
      title: 'Entrega Segura',
      desc: 'Enviamos su apostilla por medios digitales o correo certificado a cualquier lugar del mundo.'
    }
  ];

  return (
    <section id="proceso" className="section-container border-y border-white/5 bg-white/[0.01]">
      <div className="text-center mb-16">
        <span className="text-gold text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Nuestro Método</span>
        <h2 className="text-4xl md:text-5xl font-serif text-white">Gestión de Punto a Extremo</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="card-premium group flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-gold mb-8 group-hover:scale-110 group-hover:bg-gold/10 group-hover:border-gold transition-all duration-500">
              <step.icon size={28} />
            </div>
            <h3 className="text-xl font-serif text-white mb-4 italic">{step.title}</h3>
            <p className="text-white/50 text-sm font-light leading-relaxed">
              {step.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
