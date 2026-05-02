import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Landmark, Menu, X, Instagram, Facebook } from 'lucide-react';
import { cn } from '../lib/utils';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Servicios', href: '#servicios' },
    { label: 'Proceso', href: '#proceso' },
    { label: 'Cotizador', href: '#cotizador' },
    { label: 'Contacto', href: '#contacto' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-500 py-6",
      scrolled ? "bg-navy/80 backdrop-blur-md py-4 border-b border-white/5" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center transition-transform group-hover:rotate-12">
            <Landmark className="text-navy" size={24} />
          </div>
          <div className="flex flex-col">
            <span className="text-white font-serif text-xl leading-none">PUENTE LEGAL</span>
            <span className="text-gold text-[9px] tracking-[0.3em] font-bold">PREMIUM SERVICES</span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.label}
              href={link.href}
              className="text-white/70 hover:text-gold text-xs font-bold uppercase tracking-widest transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="h-4 w-px bg-white/10 mx-2" />
          <div className="flex items-center gap-4 pr-2">
            <a 
              href="https://www.instagram.com/puentelegal.co/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-white/30 hover:text-gold transition-colors"
            >
              <Instagram size={16} />
            </a>
            <a href="#" className="text-white/30 hover:text-gold transition-colors">
              <Facebook size={16} />
            </a>
          </div>
          <a href="#cotizador" className="btn-primary !py-3 !px-6 !text-[10px]">
            Cotizar Ahora
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gold"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-navy/60 backdrop-blur-xl z-[55]"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-[80%] max-w-sm bg-navy border-l border-white/10 z-[60] flex flex-col p-8 md:p-12 shadow-2xl"
            >
              <button 
                className="self-end text-gold mb-12 p-2 hover:bg-white/5 rounded-full transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X size={28} />
              </button>
              
              <div className="flex flex-col gap-6">
                <span className="text-gold text-[10px] font-bold uppercase tracking-[0.3em] mb-4">Navegación</span>
                {navLinks.map((link, i) => (
                  <motion.a 
                    key={link.label}
                    href={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-white text-2xl font-serif italic hover:text-gold transition-colors flex items-center justify-between group"
                  >
                    {link.label}
                    <div className="w-0 h-[1px] bg-gold group-hover:w-8 transition-all duration-300" />
                  </motion.a>
                ))}
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="pt-8 mt-4 border-t border-white/5"
                >
                  <a 
                    href="#cotizador" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn-primary w-full text-center block"
                  >
                    Cotizar Ahora
                  </a>

                  <div className="mt-12 space-y-6">
                    <div className="space-y-4">
                      <span className="text-white/30 text-[10px] font-bold uppercase tracking-widest block">Contacto Directo</span>
                      <p className="text-white/60 text-xs font-light">info@vmalegal.com</p>
                      <p className="text-white/60 text-xs font-light">+57 325 352 1438</p>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <a 
                        href="https://www.instagram.com/puentelegal.co/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gold"
                      >
                        <Instagram size={14} />
                      </a>
                      <a 
                        href="#" 
                        className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gold"
                      >
                        <Facebook size={14} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};
