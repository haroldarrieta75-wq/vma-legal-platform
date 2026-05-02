import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PriceDisplay } from './components/ui/PriceDisplay';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Process } from './components/Process';
import { Calculator } from './components/Calculator';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { 
  MessageCircle, 
  GraduationCap, 
  FileText, 
  ShieldAlert, 
  Briefcase, 
  Gavel, 
  Stethoscope,
  ChevronRight,
  Handshake
} from 'lucide-react';
import { cn } from './lib/utils';
import { WHATSAPP_NUMBER } from './lib/pricing';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<any | null>(null);

  const documents = [
    { id: 'academic', icon: GraduationCap, title: 'Diplomas y Académicos' },
    { id: 'civil', icon: FileText, title: 'Registros Civiles' },
    { id: 'criminal', icon: ShieldAlert, title: 'Antecedentes Penales' },
    { id: 'commercial', icon: Briefcase, title: 'Documentos Comerciales' },
    { id: 'legal', icon: Gavel, title: 'Poderes y Notariales' },
    { id: 'medical', icon: Stethoscope, title: 'Certificados Médicos' },
  ];

  const academicPackages = [
    {
      title: "Documentos de Colegio",
      price: "80.000",
      docs: ["Diploma Bachiller", "Acta de grado", "Certificados de Notas", "Constancia de estudios"],
      includes: ["1 Documento", "Secretaría Educación", "Legalización SAC", "Apostilla ante el MRE"],
      requirements: ["Escaner con buena resolución", "Enviar documentos en PDF", "1 PDF por Documento"],
      time: "10 días calendario"
    },
    {
      title: "Paquete Documentos Bachiller",
      price: "350.000 — 500.000",
      description: "Ideal para trámites personales con varios documentos",
      includes: ["Secretaría Educación", "Legalización SAC", "Apostilla ante el MRE", "Planilla Personalizada"],
      requirements: ["A partir de 5 documentos", "Escaner con buena resolución", "Enviar documentos en PDF", "1 PDF por Documento"],
      time: "10 días calendario"
    },
    {
      title: "Paquete Empresas",
      price: "1.200.000",
      description: "Optimizado para empresas e instituciones (20+ documentos con gestión personalizada)",
      includes: ["Secretaría Educación", "Legalización SAC", "Apostilla ante el MRE", "Planilla Personalizada"],
      requirements: ["A partir de 20 documentos", "Escaner con buena resolución", "Enviar documentos en PDF", "1 PDF por Documento"],
      time: "15 días calendario"
    }
  ];

  const civilPackages = [
    {
      title: "Expedidos en Notaría",
      price: "85.000",
      docs: ["Registro Civil de Nacimiento", "Registro Civil de Matrimonio", "Registro Civil de Defunción"],
      includes: ["Validación SNR", "Apostilla ante el MRE"],
      requirements: ["Gestionar copia y código de pre-apostilla en la respectiva notaría"],
      time: "1 día hábil"
    },
    {
      title: "Expedidos en Registraduría",
      price: "120.000",
      docs: ["Registro Civil de Nacimiento", "Registro Civil de Matrimonio", "Registro Civil de Defunción"],
      includes: ["Validación RGN", "Apostilla ante el MRE"],
      requirements: ["Gestionar copia reciente en la Registraduría Nacional del Estado Civil", "Enviar copia en PDF"],
      time: "10-15 días calendario"
    },
    {
      title: "Gestión Completa",
      price: "180.000 — 250.000",
      description: "Cualquier tipo de Registro Civil, expedido en Notaría o Registraduría en cualquier parte de Colombia.",
      includes: ["Solicitud de registro", "Validación RGN - SNR", "Apostilla ante el MRE"],
      requirements: ["Enviar copia de CC en PDF", "Para menores de edad debe enviar autorización"],
      time: "15 días calendario"
    }
  ];

  const criminalPackages = [
    {
      title: "Antecedentes Judiciales",
      price: "80.000",
      docs: ["Certificado de Antecedentes Judiciales con fines migratorios"],
      includes: ["Apostilla ante el MRE"],
      requirements: ["Escaner con buena resolución", "Enviar cedula en PDF"],
      time: "1 día hábil"
    },
    {
      title: "Antecedentes Procuraduría",
      price: "80.000",
      docs: ["Certificado de Antecedentes Disciplinarios"],
      includes: ["Gestión Procuraduría", "Apostilla ante el MRE"],
      requirements: ["Escaner con buena resolución", "Enviar cedula en PDF"],
      time: "1 día hábil"
    },
    {
      title: "Antecedentes Contraloría",
      price: "120.000",
      docs: ["Certificado de Antecedentes Fiscales"],
      includes: ["Gestión Contraloría", "Apostilla ante el MRE"],
      requirements: ["Escaner con buena resolución", "Enviar cedula en PDF"],
      time: "5 días hábiles"
    }
  ];

  const commercialPackages = [
    {
      title: "Documentos de Notaria",
      price: "80.000",
      docs: ["Declaración extraproceso", "Declaración de soltería", "Permiso Salida de Menor", "Escrituras"],
      includes: ["Validación SNR", "Apostilla ante el MRE"],
      requirements: ["Gestionar documento en notaria", "Solicitar código de pre-apostilla"],
      time: "1 día hábil"
    },
    {
      title: "Licencia de conducción",
      price: "135.000 — 200.000",
      docs: ["Informe General de conductor"],
      includes: ["Trámite Min. Transporte", "Apostilla ante el MRE"],
      requirements: ["Enviar licencia en PDF"],
      time: "8 días calendario"
    },
    {
      title: "Certificados Médicos",
      price: "150.000",
      docs: ["Certificado médico", "Constancia médica laboral"],
      includes: ["Legalización ante el Min. Salud", "Apostilla ante el MRE"],
      requirements: ["Escáner con buena resolución", "Enviar documento en PDF"],
      time: "15 días calendario"
    }
  ];

  const detailViews = {
    academic: {
      title: 'Gestión Académica',
      icon: GraduationCap,
      packages: academicPackages
    },
    civil: {
      title: 'Servicios de Registro Civil',
      icon: FileText,
      packages: civilPackages
    },
    criminal: {
      title: 'Gestión de Antecedentes',
      icon: ShieldAlert,
      packages: criminalPackages
    },
    commercial: {
      title: 'Documentos Comerciales y Otros',
      icon: Briefcase,
      packages: commercialPackages
    }
  };


  return (
    <div className="min-h-screen bg-navy selection:bg-gold selection:text-navy">
      <Navbar />
      
      <main>
        <Hero />
        
        <div id="servicios" className="section-container">
           <div className="max-w-4xl mx-auto text-center mb-12">
             <span className="text-gold text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Especialidades</span>
             <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Expertos en Derecho Civil y Gestoría Internacional</h2>
             <p className="text-white/60 font-light text-lg">
               Ofrecemos soluciones integrales para sus trámites de apostilla y legalización, 
               asegurando validez jurídica internacional para todos sus documentos.
             </p>
           </div>

           <AnimatePresence mode="wait">
             {!selectedCategory ? (
               <motion.div 
                 key="grid"
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: -20 }}
                 className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
               >
                  {documents.map((doc, i) => (
                    <button 
                      key={i} 
                      onClick={() => {
                        if (doc.id === 'academic' || doc.id === 'civil' || doc.id === 'criminal' || doc.id === 'commercial') {
                          setSelectedCategory(doc.id);
                          setSelectedPackage(null);
                        }
                      }}
                      className={`flex flex-col items-center text-center p-6 rounded-2xl border border-white/5 bg-white/[0.02] transition-all group ${(doc.id === 'academic' || doc.id === 'civil' || doc.id === 'criminal' || doc.id === 'commercial') ? 'cursor-pointer hover:border-gold/30 hover:bg-white/[0.04]' : 'cursor-default opacity-80'}`}
                    >
                       <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold mb-4 group-hover:scale-110 transition-transform">
                          <doc.icon size={24} />
                       </div>
                       <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-white/70 leading-tight">
                         {doc.title}
                       </span>
                    </button>
                  ))}
               </motion.div>
             ) : (
               <motion.div 
                 key="detail-view"
                 initial={{ opacity: 0, x: 50 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -50 }}
                 className="space-y-12"
               >
                 <div className="flex flex-col gap-8">
                   {/* Breadcrumbs */}
                   <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
                     <button 
                       onClick={() => { setSelectedCategory(null); setSelectedPackage(null); }}
                       className="hover:text-gold transition-colors"
                     >
                       Servicios
                     </button>
                     <ChevronRight size={10} className="text-white/10" />
                     <button 
                       onClick={() => setSelectedPackage(null)}
                       className={cn("transition-colors", !selectedPackage ? "text-gold" : "hover:text-gold")}
                     >
                       {detailViews[selectedCategory as keyof typeof detailViews]?.title}
                     </button>
                     {selectedPackage && (
                       <>
                         <ChevronRight size={10} className="text-white/10" />
                         <span className="text-gold">{selectedPackage.title}</span>
                       </>
                     )}
                   </div>

                   <div className="flex items-center justify-between">
                     <button 
                       onClick={() => {
                         if (selectedPackage) {
                           setSelectedPackage(null);
                         } else {
                           setSelectedCategory(null);
                         }
                       }}
                       className="flex items-center gap-2 text-gold text-xs font-bold uppercase tracking-widest hover:gap-4 transition-all"
                     >
                       <motion.span>← {selectedPackage ? 'Volver a la lista' : 'Volver a servicios'}</motion.span>
                     </button>
                     <div className="flex items-center gap-3">
                       {(() => {
                         const Icon = detailViews[selectedCategory as keyof typeof detailViews]?.icon;
                         return Icon ? <Icon className="text-gold" size={24} /> : null;
                       })()}
                       <h3 className="text-2xl font-serif italic text-white">
                         {selectedPackage ? selectedPackage.title : detailViews[selectedCategory as keyof typeof detailViews]?.title}
                       </h3>
                     </div>
                   </div>
                 </div>

                 {selectedPackage ? (
                   <motion.div 
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     className="max-w-2xl mx-auto"
                   >
                    <div className="card-premium border-gold/20 bg-white/[0.04] p-10">
                        <div className="mb-10 text-center flex flex-col items-center">
                          <h4 className="text-3xl font-serif text-white mb-6 underline underline-offset-8 decoration-gold/20">{selectedPackage.title}</h4>
                          <PriceDisplay 
                            price={selectedPackage.price} 
                            sizeClass="text-[44px]" 
                            centered 
                            label="Resultado Estimado" 
                            note="* Este valor es una referencia. Confirmamos disponibilidad y precio final en menos de 120 minutos."
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                          <div className="space-y-8">
                            {selectedPackage.docs && (
                              <div>
                                <span className="text-[10px] uppercase tracking-widest text-gold/60 font-bold block mb-4">Documentos:</span>
                                <div className="space-y-3">
                                  {selectedPackage.docs.map((doc: string, idx: number) => (
                                    <div key={idx} className="flex items-start gap-3 text-sm text-white/80 leading-snug">
                                      <div className="w-1.5 h-1.5 bg-gold rounded-full mt-1.5 shrink-0" />
                                      {doc}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {selectedPackage.description && (
                              <div>
                                <span className="text-[10px] uppercase tracking-widest text-gold/60 font-bold block mb-4">Descripción:</span>
                                <p className="text-white/50 text-sm font-light italic leading-relaxed">
                                  {selectedPackage.description}
                                </p>
                              </div>
                            )}
                          </div>

                          <div className="space-y-8">
                            <div>
                              <span className="text-[10px] uppercase tracking-widest text-gold/60 font-bold block mb-4">Servicio Incluye:</span>
                              <div className="space-y-3">
                                {selectedPackage.includes.map((inc: string, idx: number) => (
                                  <div key={idx} className="flex items-center gap-3 text-sm text-white/70">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-gold shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
                                    {inc}
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div>
                              <span className="text-[10px] uppercase tracking-widest text-gold/60 font-bold block mb-4">Requisitos Previos:</span>
                              <div className="space-y-3">
                                {selectedPackage.requirements.map((req: string, idx: number) => (
                                  <div key={idx} className="text-xs text-white/50 leading-relaxed italic border-l border-gold/20 pl-4 py-1">
                                    {req}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="mt-12 pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                           <div className="flex items-center gap-3 text-white/50 bg-white/5 px-4 py-2 rounded-full">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                              <span className="text-xs font-bold uppercase tracking-wider">Tiempo estimado: {selectedPackage.time}</span>
                           </div>
                           <a href="#cotizador" className="btn-primary w-full md:w-auto text-center">Solicitar Gestión</a>
                        </div>
                     </div>
                   </motion.div>
                 ) : (
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                     {detailViews[selectedCategory as keyof typeof detailViews]?.packages.map((pkg: any, i: number) => (
                       <div key={i} className="card-premium group border-white/5 bg-white/[0.02] hover:border-gold/20 flex flex-col h-full">
                         <div className="mb-6">
                           <h4 className="text-lg font-serif text-white mb-4 line-clamp-1 h-7">{pkg.title}</h4>
                           <PriceDisplay price={pkg.price} sizeClass="text-[24px]" label="Presupuesto" showIcon={false} />
                         </div>

                         {pkg.description && (
                           <p className="text-white/50 text-sm italic mb-6 leading-relaxed">
                             {pkg.description}
                           </p>
                         )}

                         {pkg.docs && (
                           <div className="mb-6 space-y-2">
                             {pkg.docs.map((doc: string, idx: number) => (
                               <div key={idx} className="flex items-center gap-2 text-xs text-white/70">
                                 <div className="w-1 h-1 bg-gold rounded-full" />
                                 {doc}
                               </div>
                             ))}
                           </div>
                         )}

                         <div className="mt-auto space-y-6">
                           <div>
                             <span className="text-[10px] uppercase tracking-widest text-gold/60 font-bold block mb-3">Incluye:</span>
                             <div className="space-y-2">
                               {pkg.includes.map((inc: string, idx: number) => (
                                 <div key={idx} className="flex items-center gap-2 text-xs text-white/60">
                                   <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-gold"><polyline points="20 6 9 17 4 12"/></svg>
                                   {inc}
                                 </div>
                               ))}
                             </div>
                           </div>

                           <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                              <div className="flex items-center gap-2 text-[10px] text-white/40">
                                 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                                 {pkg.time}
                              </div>
                              <button 
                                onClick={() => setSelectedPackage(pkg)}
                                className="text-[10px] font-bold text-gold uppercase tracking-widest hover:underline"
                              >
                                Ver Detalles
                              </button>
                           </div>
                         </div>
                       </div>
                     ))}
                   </div>
                 )}
               </motion.div>
             )}
           </AnimatePresence>
        </div>

        <Process />

        {/* Visas Section */}
        <section className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 text-center lg:text-left">
              <div>
                <span className="text-gold text-xs font-bold tracking-[0.3em] uppercase mb-4 block italic">Internacionalización</span>
                <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Visas de Turismo <br /><span className="italic text-gradient-gold">para extranjeros</span></h2>
                <p className="text-white/60 font-light text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  Dirigida a extranjeros que ingresan a Colombia con fines de turismo, recreación o visitas, sin generar ingresos en el país. Vigencia hasta por un (1) año, con permanencia de noventa (90) días calendario, prorrogables una sola vez por igual término.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  'Asesoría en Requisitos',
                  'Gestión de Seguro Médico',
                  'Itinerario de Viaje',
                  'Carga de Documentación',
                  'Seguimiento 24/7',
                  'Representación Legal'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-white/70 text-sm">
                    <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="flex justify-center lg:justify-start pt-4">
                <button 
                  onClick={() => document.getElementById('visa-features')?.scrollIntoView({ behavior: 'smooth' })}
                  className="btn-outline !py-3"
                >
                  Más información
                </button>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gold/10 blur-[80px] rounded-full group-hover:bg-gold/20 transition-all duration-700" />
              <div className="relative border border-white/10 bg-navy-light/40 backdrop-blur-3xl rounded-[2.5rem] p-8 md:p-12 overflow-hidden shadow-3xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full -mr-16 -mt-16" />
                
                <div className="space-y-6 relative z-10">
                  <div className="w-14 h-14 bg-gold rounded-2xl flex items-center justify-center text-navy shadow-lg shadow-gold/20">
                    <FileText size={24} />
                  </div>
                  <h3 className="text-2xl font-serif italic text-white text-gradient-gold">Gestión Garantizada</h3>
                  <p className="text-white/40 text-sm font-light">
                    Evitamos rechazos accidentales por errores en la carga de datos. 
                    Nuestra tasa de aprobación en primer intento es superior al 95%.
                  </p>
                  
                  <div className="pt-6 border-t border-white/5 space-y-4">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-white/40 uppercase tracking-widest">Tiempo estimado:</span>
                      <span className="text-gold font-bold">5-10 días hábiles</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-white/40 uppercase tracking-widest">Acompañamiento:</span>
                      <span className="text-gold font-bold">Personalizado 1-a-1</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* New Visa Features Section from image */}
          <div id="visa-features" className="mt-24 pt-24 border-t border-white/5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="group flex flex-col items-center lg:items-start text-center lg:text-left space-y-4">
                <div className="w-20 h-20 bg-gold/10 border border-gold/20 rounded-3xl flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-all duration-500 shadow-xl shadow-gold/5">
                  <div className="w-12 h-12 border-2 border-current rounded-xl flex items-center justify-center">
                    <GraduationCap size={32} />
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="text-white font-serif text-xl tracking-tight font-bold group-hover:text-gold transition-colors relative inline-block">
                    TRÁMITE DE VISA DE ESTUDIOS
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all duration-500 group-hover:w-full" />
                  </h4>
                  <p className="text-white/40 text-sm font-light leading-relaxed">
                    Nos encargamos de todo el proceso para que consigas tu visa de estudios sin sorpresas ni retrasos innecesarios.
                  </p>
                </div>
              </div>

              <div className="group flex flex-col items-center lg:items-start text-center lg:text-left space-y-4">
                <div className="w-20 h-20 bg-gold/10 border border-gold/20 rounded-3xl flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-all duration-500 shadow-xl shadow-gold/5">
                  <div className="w-12 h-12 border-2 border-current rounded-xl flex items-center justify-center">
                    <MessageCircle size={32} />
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="text-white font-serif text-xl tracking-tight font-bold group-hover:text-gold transition-colors relative inline-block">
                    TRATO PERSONALIZADO
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all duration-500 group-hover:w-full" />
                  </h4>
                  <p className="text-white/40 text-sm font-light leading-relaxed">
                    Nos importan las personas. Por eso te ofrecemos un trato cercano y personalizado durante todo el camino.
                  </p>
                </div>
              </div>

              <div className="group flex flex-col items-center lg:items-start text-center lg:text-left space-y-4">
                <div className="w-20 h-20 bg-gold/10 border border-gold/20 rounded-3xl flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-all duration-500 shadow-xl shadow-gold/5">
                  <div className="w-12 h-12 border-2 border-current rounded-xl flex items-center justify-center">
                    <Handshake size={32} />
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="text-white font-serif text-xl tracking-tight font-bold group-hover:text-gold transition-colors relative inline-block">
                    ACOMPAÑAMIENTO AL LLEGAR
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all duration-500 group-hover:w-full" />
                  </h4>
                  <p className="text-white/40 text-sm font-light leading-relaxed">
                    También te ayudamos con todos los trámites que debes realizar al llegar a España para tu completa tranquilidad.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Calculator />
        <Contact />
      </main>

      <Footer />

      {/* Floating WhatsApp for Mobile */}
      <a 
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola%2C%20necesito%20asesoría%20con%20un%20trámite%20legal.`}
        target="_blank"
        rel="noopener noreferrer"
        className="md:hidden fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all"
      >
        <MessageCircle size={24} fill="currentColor" />
      </a>
    </div>
  );
}
