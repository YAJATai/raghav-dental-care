import { useState, FormEvent } from 'react';
import { CLINIC_CONTACT } from '../data';
import { MapPin, Phone, Mail, Clock, Check, Send } from 'lucide-react';

export default function ContactOverlay() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !msg) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMsg('');
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-white/15 pb-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#a3a3a3] font-mono">Location & Clinic Hours</span>
          <h3 className="text-3xl font-display mt-1" style={{ fontFamily: "'Instrument Serif', serif" }}>
            Reach Out to Us
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Contact Coordinates */}
        <div className="md:col-span-6 space-y-4">
          <p className="text-sm text-[#c8c8c8] leading-relaxed">
            Raghav Dental Care is located in Malviya Nagar, the medical hub of south Jaipur. Ample parking is available immediately in front of our outpatient gate.
          </p>

          <div className="space-y-3.5 pt-2">
            {/* Address */}
            <div className="flex items-start gap-3 bg-white/[0.02] p-3.5 rounded-xl border border-white/5">
              <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/50 block">ADDRESS</span>
                <span className="text-xs text-white/90 leading-relaxed block mt-0.5">
                  {CLINIC_CONTACT.address}
                </span>
              </div>
            </div>

            {/* Direct Lines */}
            <div className="flex items-start gap-3 bg-white/[0.02] p-3.5 rounded-xl border border-white/5">
              <Phone className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/50 block">DIRECT LINES</span>
                <span className="text-xs text-white/90 leading-relaxed block mt-0.5 font-mono">
                  {CLINIC_CONTACT.phone} / {CLINIC_CONTACT.secPhone}
                </span>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-3 bg-white/[0.02] p-3.5 rounded-xl border border-white/5">
              <Mail className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/50 block">EMAIL ENQUIRIES</span>
                <span className="text-xs text-white/90 leading-relaxed block mt-0.5 font-mono">
                  {CLINIC_CONTACT.email}
                </span>
              </div>
            </div>

            {/* Timings */}
            <div className="flex items-start gap-3 bg-white/[0.02] p-3.5 rounded-xl border border-white/5">
              <Clock className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/50 block">OPERATING SCHEDULE</span>
                <span className="text-xs text-white/90 leading-relaxed block mt-0.5">
                  {CLINIC_CONTACT.timings}
                </span>
                <span className="text-[11px] text-red-300 font-medium block mt-1">
                  {CLINIC_CONTACT.closed}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Message / Enquiry Form */}
        <div className="md:col-span-6 bg-white/[0.03] p-5 rounded-2xl border border-white/10 space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-[#a0a0a0] block">Send Direct Message</span>
          
          {submitted ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-10 h-10 bg-emerald-500/20 border border-emerald-500/35 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-5 h-5" />
              </div>
              <div>
                <span className="text-sm font-semibold text-white block">Message Transmitted</span>
                <span className="text-xs text-white/60 leading-normal block mt-1">We appreciate your outreach. Our Jaipur patient support line will contact you shortly.</span>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-white/20 text-white placeholder-white/35 transition-all"
                />
              </div>

              <div>
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-white/20 text-white placeholder-white/35 transition-all"
                />
              </div>

              <div>
                <textarea
                  required
                  rows={3}
                  placeholder="How can we assist your dentist journey? (e.g., query about ceramic braces, slot availability)"
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-white/20 text-white placeholder-white/35 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-white text-[#002f47] text-xs font-semibold rounded-full hover:scale-[1.02] transition-all cursor-pointer flex items-center justify-center gap-1"
              >
                Transmit Enquiry <Send className="w-3 h-3 ml-1" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
