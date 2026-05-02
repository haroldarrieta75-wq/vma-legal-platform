import React from 'react';
import { Landmark, MessageSquare, Mail, Instagram, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gold rounded flex items-center justify-center">
                <Landmark className="text-navy" size={18} />
              </div>
              <span className="text-white font-serif text-xl">PUENTE LEGAL</span>
            </div>
            <p className="text-white/40 max-w-sm font-light text-sm leading-relaxed">
              Expertos en trámites legales internacionales, apostillas y gestión documental en Colombia. 
              Servicio premium para despachos de abogados y particulares en el exterior.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a 
                href="https://www.instagram.com/puentelegal.co/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/50 transition-all group"
              >
                <Instagram size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/50 transition-all group"
              >
                <Facebook size={20} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest">Navegación</h4>
            <ul className="space-y-4">
              <li><a href="#servicios" className="text-white/40 hover:text-gold text-sm transition-colors">Servicios</a></li>
              <li><a href="#proceso" className="text-white/40 hover:text-gold text-sm transition-colors">Proceso</a></li>
              <li><a href="#cotizador" className="text-white/40 hover:text-gold text-sm transition-colors">Cotizador</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/40 hover:text-gold text-sm transition-colors">Términos de Servicio</a></li>
              <li><a href="#" className="text-white/40 hover:text-gold text-sm transition-colors">Política de Privacidad</a></li>
              <li><a href="#" className="text-white/40 hover:text-gold text-sm transition-colors">Cookies</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-white/30 text-[10px] uppercase font-bold tracking-[0.2em]">
            © {currentYear} Víctor Manuel Arrieta. Todos los derechos reservados.
          </div>
          
          <div className="flex items-center gap-6">
            <a href="mailto:info@vmalegal.com" className="text-white/40 hover:text-white transition-colors">
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
