import { useState } from 'react';
import { motion } from 'motion/react';
import { SMILE_GALLERY } from '../data';
import { Sparkles, Trophy, ArrowRight, Check } from 'lucide-react';

interface SmileGalleryOverlayProps {
  onClose: () => void;
  onBook: () => void;
}

export default function SmileGalleryOverlay({ onClose, onBook }: SmileGalleryOverlayProps) {
  const [activeCase, setActiveCase] = useState<string>(SMILE_GALLERY[0].id);
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage

  const currentCase = SMILE_GALLERY.find(c => c.id === activeCase) || SMILE_GALLERY[0];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-white/15 pb-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#a3a3a3] font-mono">Restoration Outcomes</span>
          <h3 className="text-3xl font-display mt-1" style={{ fontFamily: "'Instrument Serif', serif" }}>
            Smile Transformation Gallery
          </h3>
        </div>
      </div>

      <p className="text-sm text-[#c8c8c8] leading-relaxed">
        Explore clinical, non-invasive results achieved by Dr. Raghav's gentle orthodontic & cosmetic guidance in Jaipur.
      </p>

      {/* Case Navigator */}
      <div className="flex flex-wrap gap-2.5">
        {SMILE_GALLERY.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveCase(item.id)}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
              activeCase === item.id 
                ? "bg-white text-[#002f47] font-semibold" 
                : "bg-white/5 hover:bg-white/10 text-[#cccccc]"
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>

      {/* Interactive Transformation Visualizer Card */}
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.02] p-6 space-y-4">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-mono tracking-wider bg-white/15 text-white/90 px-2.5 py-0.5 rounded-full">
            {currentCase.category}
          </span>
          <span className="text-xs text-[#a3a3a3]">• Verified Clinic Record</span>
        </div>

        {/* Swipe / Compare Block */}
        <div className="relative h-52 bg-gradient-to-br from-white/5 to-white/0 rounded-xl border border-white/5 overflow-hidden flex flex-col justify-between p-4">
          
          {/* Before half */}
          <div className="absolute inset-0 flex items-center justify-start pl-8 pr-1/2 select-none pointer-events-none bg-gradient-to-r from-red-500/10 to-transparent">
            {sliderPosition > 20 && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-2 max-w-xs"
              >
                <span className="text-[10px] font-mono uppercase tracking-widest text-red-300 font-semibold bg-red-950/40 px-2 py-0.5 rounded border border-red-500/20">
                  {currentCase.beforeLabel || "Initial State"}
                </span>
                <p className="text-sm italic text-white/75 font-serif leading-tight">
                  "Misalignment caused functional wear and lack of speech confidence."
                </p>
              </motion.div>
            )}
          </div>

          {/* After half */}
          <div className="absolute inset-0 flex items-center justify-end pr-8 pl-1/2 select-none pointer-events-none bg-gradient-to-l from-emerald-500/10 to-transparent">
            {sliderPosition < 80 && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-2 max-w-xs text-right"
              >
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-300 font-semibold bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/20">
                  {currentCase.afterLabel || "Restored State"}
                </span>
                <p className="text-sm tracking-tight text-white font-medium leading-tight">
                  "Perfect natural spacing, radiant symmetry, & structural strength."
                </p>
              </motion.div>
            )}
          </div>

          {/* Slider Line Overlay */}
          <div 
            className="absolute top-0 bottom-0 w-0.5 bg-white bg-opacity-70 cursor-ew-resize z-20"
            style={{ left: `${sliderPosition}%` }}
          >
            {/* Handle icon */}
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-[#002f47] border border-white flex items-center justify-center shadow-lg pointer-events-none text-xs font-serif font-bold italic select-none">
              &lt;&gt;
            </div>
          </div>

          {/* Invisible Range Input spanning the visual comparison */}
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={sliderPosition} 
            onChange={(e) => setSliderPosition(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30"
          />

          <div className="mt-auto w-full flex items-center justify-between text-[11px] text-[#808080] font-mono relative z-10 pointer-events-none">
            <span>Drag slider left / right to compare</span>
            <span className="text-emerald-400 font-semibold flex items-center gap-1">
              <Sparkles className="w-3 h-3 animate-pulse" /> 100% Patient Delight
            </span>
          </div>
        </div>

        {/* Narrative */}
        <div className="space-y-2 mt-4 text-[#bfbfbf] text-xs sm:text-sm leading-relaxed">
          <p>{currentCase.description}</p>
        </div>
      </div>

      <div className="pt-4 border-t border-white/10 flex items-center gap-4 justify-between">
        <div className="flex items-center gap-2 text-xs text-[#b8b8b8]">
          <Trophy className="w-4 h-4 text-white/60" />
          <span>Awarded Best Smile Transformations (Jaipur Core)</span>
        </div>
        <button
          onClick={onBook}
          className="px-5 py-2.5 rounded-full text-xs font-semibold bg-white text-[#002f47] hover:scale-[1.03] transition-all cursor-pointer"
        >
          Book Alignment Consultation
        </button>
      </div>
    </div>
  );
}
