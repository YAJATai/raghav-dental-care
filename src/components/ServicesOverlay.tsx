import { DENTAL_SERVICES } from '../data';
import { Sparkles, Heart, ShieldCheck, Sun, Layers, HelpCircle, Check, ChevronRight } from 'lucide-react';

interface ServicesOverlayProps {
  onSelectService: (serviceId: string) => void;
  onClose: () => void;
}

export default function ServicesOverlay({ onSelectService, onClose }: ServicesOverlayProps) {
  const renderServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-white/80" />;
      case 'Heart': return <Heart className="w-5 h-5 text-white/80" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-white/80" />;
      case 'Sun': return <Sun className="w-5 h-5 text-white/80" />;
      case 'Layers': return <Layers className="w-5 h-5 text-white/80" />;
      default: return <HelpCircle className="w-5 h-5 text-white/80" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-white/15 pb-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#a3a3a3] font-mono">Precision Treatment Suites</span>
          <h3 className="text-3xl font-display mt-1" style={{ fontFamily: "'Instrument Serif', serif" }}>
            Our Signature Services
          </h3>
        </div>
      </div>

      <p className="text-sm text-[#c8c8c8] leading-relaxed">
        We specialize in advanced restorative dentistry. Our Jaipur clinic incorporates 3D digital imaging, intraoral scanning, and quiet-drill technology for a gentle, anxiety-free appointment.
      </p>

      <div className="space-y-3.5">
        {DENTAL_SERVICES.map((service) => (
          <div 
            key={service.id}
            className="group relative rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:bg-white/[0.04] p-4 transition-all duration-300"
          >
            <div className="flex items-start sm:items-center justify-between gap-4 flex-col sm:flex-row">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-white/5 flex items-center justify-center mt-0.5 group-hover:bg-white/10 transition-colors">
                  {renderServiceIcon(service.iconName)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-white">{service.name}</span>
                    <span className="text-[10px] font-mono bg-white/10 text-[#d0d0d0] px-2 py-0.5 rounded-full">
                      {service.category}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed max-w-md">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between w-full sm:w-auto pt-3 sm:pt-0 border-t border-white/5 sm:border-0">
                <span className="text-xs font-mono text-[#a8a8a8] bg-white/5 px-2.5 py-1 rounded-md sm:mr-4">
                  ~ {service.duration}
                </span>
                <button
                  onClick={() => onSelectService(service.id)}
                  className="px-4 py-2 bg-white/10 group-hover:bg-white group-hover:text-[#002f47] text-white text-xs font-semibold rounded-full transition-all flex items-center gap-1 cursor-pointer"
                >
                  Book Treatment <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-white/10 text-xs text-[#a3a3a3] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <span>* Estimates provided for active clinical evaluation. No booking fees required.</span>
        <span className="text-emerald-400 font-mono">● Jaipur Clinic Fully Operational</span>
      </div>
    </div>
  );
}
