export type ServiceType = 'nacimiento' | 'matrimonio' | 'defuncion' | 'antecedentes' | 'visas';
export type ManagementType = 'unknown' | 'digital' | 'fisico';

interface PricingResult {
  total: number;
  min?: number;
  max?: number;
  unitPrice: number;
  discount: number;
}

export const WHATSAPP_NUMBER = '573042438023';

/**
 * Business logic for PUENTE LEGAL Pricing
 */
export const calculatePricing = (
  type: ServiceType,
  count: number,
  management: ManagementType
): PricingResult => {
  const quantity = Math.max(1, count);
  
  // Volume discounts
  let discount = 0;
  if (quantity >= 51) discount = 0.15;
  else if (quantity >= 16) discount = 0.10;
  else if (quantity >= 6) discount = 0.05;

  if (type === 'antecedentes') {
    const base = 100000;
    const unitPrice = Math.round(base * (1 - discount));
    return { total: unitPrice * quantity, unitPrice, discount };
  }

  if (type === 'visas') {
    const base = 450000; // Professional management for tourism visa
    const unitPrice = Math.round(base * (1 - discount));
    return { total: unitPrice * quantity, unitPrice, discount };
  }

  if (management === 'unknown') {
    const minUnit = Math.round(135000 * (1 - discount));
    const maxUnit = Math.round(200000 * (1 - discount));
    return { 
      min: minUnit * quantity, 
      max: maxUnit * quantity, 
      unitPrice: minUnit, 
      total: minUnit * quantity,
      discount 
    };
  }

  const basePrice = management === 'digital' ? 135000 : 200000;
  const unitPrice = Math.round(basePrice * (1 - discount));
  
  return { 
    total: unitPrice * quantity, 
    unitPrice, 
    discount 
  };
};

export const generateWhatsAppLink = (type: string, count: number, priceStr: string) => {
  const msg = encodeURIComponent(
    `Hola PUENTE LEGAL, solicito cotización para:\n` +
    `• Servicio: ${type}\n` +
    `• Cantidad: ${count}\n` +
    `• Estimado: ${priceStr}`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
};
