import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export function WhatsAppButton() {
  const phoneNumber = '573042438023';
  const message = encodeURIComponent('Hola Víctor, me gustaría solicitar información sobre los servicios de apostilla.');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0, x: 20 }}
      animate={{ scale: 1, opacity: 1, x: 0 }}
      whileHover={{ scale: 1.05, backgroundColor: '#128C7E' }}
      whileTap={{ scale: 0.95 }}
      id="whatsapp-float"
      className="fixed bottom-6 right-6 z-[1000] flex items-center gap-3 bg-[#25D366] text-white px-6 py-3 rounded-full shadow-[0_10px_30px_-5px_rgba(37,211,102,0.4)] transition-all font-medium text-sm border border-white/20"
    >
      <MessageCircle size={20} className="fill-current" />
      <span className="font-bold tracking-tight">WhatsApp</span>
    </motion.a>
  );
}
