import React from 'react';
import { Calculator } from 'lucide-react';
import { cn } from '../../lib/utils';

interface PriceDisplayProps {
  price: string;
  sizeClass?: string;
  centered?: boolean;
  label?: string;
  showIcon?: boolean;
  note?: string;
}

export const PriceDisplay: React.FC<PriceDisplayProps> = ({ 
  price, 
  sizeClass = "text-[32px]", 
  centered = false,
  label,
  showIcon = true,
  note
}) => {
  const parts = price.split(' — ');

  return (
    <div className={cn("flex flex-col", centered ? "items-center" : "items-start")}>
      {label && (
        <div className={cn(
          "text-[11px] tracking-[3px] uppercase font-bold mb-4 flex items-center gap-2",
          centered ? "text-gold" : "text-white/40"
        )}>
          {showIcon && <Calculator size={14} className="mb-0.5" />}
          {label}
        </div>
      )}
      
      <div className={cn(
        "flex flex-wrap items-center gap-x-6 gap-y-2 font-cormorant font-medium tracking-[1px] text-[#EAEAEA] leading-none",
        sizeClass,
        centered ? "justify-center" : "justify-start"
      )}>
        {parts.map((part, idx) => (
          <React.Fragment key={idx}>
            <div className="flex items-baseline gap-1.5 whitespace-nowrap">
              <span className="text-[0.5em] text-gold font-semibold uppercase tracking-tighter sm:text-[0.6em]">$</span>
              <span className="tabular-nums">{part.trim()}</span>
            </div>
            {idx < parts.length - 1 && (
              <div className="flex items-center justify-center min-w-[20px] opacity-20 mx-[-0.5rem] sm:mx-0">
                <span className="text-[0.4em] font-sans font-light scale-x-[2]">/</span>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {note && (
        <div className={cn(
          "text-[11px] text-white/40 italic mt-6 max-w-[320px] leading-relaxed",
          centered ? "text-center" : "text-left"
        )}>
          {note}
        </div>
      )}
    </div>
  );
};
