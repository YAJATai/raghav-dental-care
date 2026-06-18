import { DR_RAGHAV_BIO } from '../data';
import { Award, Quote, CheckCircle, Sparkles } from 'lucide-react';

interface DrRaghavOverlayProps {
  onBook: () => void;
}

export default function DrRaghavOverlay({ onBook }: CustomBioProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-white/15 pb-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#a3a3a3] font-mono">Our Chief Consultant</span>
          <h3 className="text-3xl font-display mt-1" style={{ fontFamily: "'Instrument Serif', serif" }}>
            About Dr. Raghav Sharma
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Bio Text Frame */}
        <div className="md:col-span-8 space-y-4">
          <div>
            <h4 className="text-lg font-semibold text-white">{DR_RAGHAV_BIO.name}</h4>
            <p className="text-xs font-mono text-[#a8a8a8] mt-0.5">{DR_RAGHAV_BIO.credentials}</p>
            <p className="text-xs text-emerald-400 mt-1 font-medium">{DR_RAGHAV_BIO.title}</p>
          </div>

          <p className="text-sm text-[#c8c8c8] leading-relaxed">
            {DR_RAGHAV_BIO.bio}
          </p>

          {/* Core Credentials & Achievements Checklist */}
          <div className="space-y-2.5 pt-2">
            <span className="text-xs font-mono uppercase tracking-wider text-[#a0a0a0] block">Specialist Milestones</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#d0d0d0]">
              {DR_RAGHAV_BIO.achievements.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 bg-white/[0.02] p-2.5 rounded-xl border border-white/5">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Philosophy Quote Card */}
        <div className="md:col-span-4 bg-white/[0.04] p-5 rounded-2xl border border-white/10 space-y-4 md:sticky md:top-4">
          <div className="flex items-start gap-1">
            <Quote className="w-8 h-8 text-white/15 shrink-0" />
            <p className="text-sm italic font-serif text-white/90 leading-relaxed pt-2">
              "{DR_RAGHAV_BIO.quote}"
            </p>
          </div>

          <div className="border-t border-white/10 pt-4 text-center">
            <span className="text-[10px] font-mono text-white/50 block mb-3">CLINICAL AVAILABILITY IN JAIPUR</span>
            <button
              onClick={onBook}
              className="w-full py-2.5 bg-white text-[#002f47] text-xs font-semibold rounded-full hover:scale-[1.03] transition-all cursor-pointer flex items-center justify-center gap-1"
            >
              Consult Dr. Raghav
            </button>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-white/10 text-xs text-[#a3a3a3] flex items-center gap-2">
        <Award className="w-4 h-4 text-white/50 shrink-0" />
        <span>MDS registered with Rajasthan Dental Council. Dedicated to infection control standards.</span>
      </div>
    </div>
  );
}

// Support alternative props matching interface of active usage
type CustomBioProps = DrRaghavOverlayProps;
