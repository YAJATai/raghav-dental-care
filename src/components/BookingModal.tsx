import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Sparkles, Heart, ShieldCheck, Sun, Layers, Check, ChevronRight } from 'lucide-react';
import { DENTAL_SERVICES } from '../data';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedServiceId?: string;
  onSuccess: (appointment: any) => void;
}

export default function BookingModal({ isOpen, onClose, selectedServiceId, onSuccess }: BookingModalProps) {
  const [step, setStep] = useState<number>(1);
  const [service, setService] = useState<string>(selectedServiceId || DENTAL_SERVICES[0].id);
  const [date, setDate] = useState<string>("");
  const [timeSlot, setTimeSlot] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  // Get next 7 business days (skipping Sundays)
  const getNext7Days = () => {
    const dates = [];
    const today = new Date();
    let current = new Date(today);
    
    // Add 1 day to make sure appointments are from tomorrow onwards
    current.setDate(current.getDate() + 1);

    while (dates.length < 7) {
      // 0 is Sunday
      if (current.getDay() !== 0) {
        dates.push(new Date(current));
      }
      current.setDate(current.getDate() + 1);
    }
    return dates;
  };

  const bookingDates = getNext7Days();

  const formattedDateString = (d: Date) => {
    return d.toISOString().split('T')[0];
  };

  const getDayName = (d: Date) => {
    return d.toLocaleDateString('en-US', { weekday: 'short' });
  };

  const getDayNum = (d: Date) => {
    return d.getDate();
  };

  const getMonthName = (d: Date) => {
    return d.toLocaleDateString('en-US', { month: 'short' });
  };

  const timeSlots = [
    "10:30 AM", "11:30 AM", "12:30 PM", 
    "05:15 PM", "06:15 PM", "07:15 PM", "08:15 PM"
  ];

  const handleNextStep = () => {
    if (step === 1 && service) {
      setStep(2);
    } else if (step === 2 && date && timeSlot) {
      setStep(3);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !email) return;

    const selectedServiceObj = DENTAL_SERVICES.find(s => s.id === service);
    const appointmentId = "RDC-" + Math.floor(100000 + Math.random() * 900000);
    
    const appointment = {
      id: appointmentId,
      serviceName: selectedServiceObj?.name || "Consultation",
      serviceCategory: selectedServiceObj?.category || "Dentistry",
      date,
      timeSlot,
      patientName: name,
      patientPhone: phone,
      patientEmail: email,
      notes,
      createdAt: new Date().toISOString()
    };

    onSuccess(appointment);
    setStep(4); // Show success screen
  };

  const handleResetAndClose = () => {
    setStep(1);
    setDate("");
    setTimeSlot("");
    setName("");
    setPhone("");
    setEmail("");
    setNotes("");
    onClose();
  };

  const renderServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-white/80" />;
      case 'Heart': return <Heart className="w-5 h-5 text-white/80" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-white/80" />;
      case 'Sun': return <Sun className="w-5 h-5 text-white/80" />;
      case 'Layers': return <Layers className="w-5 h-5 text-white/80" />;
      default: return <Heart className="w-5 h-5 text-white/80" />;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleResetAndClose}
        className="absolute inset-0 bg-black/65 backdrop-blur-md"
      />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-2xl liquid-glass rounded-3xl p-6 sm:p-8 text-white z-10 max-h-[90vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button 
          onClick={handleResetAndClose}
          type="button"
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <span className="text-xs uppercase tracking-widest text-[#a3a3a3] font-mono">Jaipur Clinical Branch</span>
          <h2 className="text-3xl font-normal mt-1 tracking-tight font-display" style={{ fontFamily: "'Instrument Serif', serif" }}>
            {step === 4 ? "Booking Confirmed" : "Secure Guided Booking"}
          </h2>
          {step < 4 && (
            <div className="flex items-center gap-1.5 mt-3">
              {[1, 2, 3].map((s) => (
                <div 
                  key={s} 
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    s === step 
                      ? "w-8 bg-white" 
                      : s < step 
                        ? "w-4 bg-white/40" 
                        : "w-4 bg-white/10"
                  }`} 
                />
              ))}
            </div>
          )}
        </div>

        {/* Step 1: Service Selection */}
        {step === 1 && (
          <div className="space-y-4">
            <p className="text-sm text-[#a3a3a3] mb-2 leading-relaxed">
              Select the treatment path designed for your optimal comfort & restorative alignment.
            </p>
            <div className="grid grid-cols-1 gap-3">
              {DENTAL_SERVICES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setService(s.id)}
                  type="button"
                  className={`flex items-[#b3b3b3] items-start p-4 rounded-2xl text-left transition-all relative ${
                    service === s.id 
                      ? "bg-white/10 ring-1 ring-white/30" 
                      : "bg-white/5 hover:bg-white/8 transition-colors"
                  }`}
                >
                  <div className="mr-4 mt-0.5 p-2 rounded-xl bg-white/5 flex items-center justify-center">
                    {renderServiceIcon(s.iconName)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm text-foreground">{s.name}</span>
                      <span className="text-xs font-mono text-[#a3a3a3] bg-white/5 px-2.5 py-0.5 rounded-full">{s.duration}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{s.description}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex justify-end pt-4 border-t border-white/10 mt-6">
              <button 
                onClick={handleNextStep}
                type="button"
                className="inline-flex items-center gap-1 border border-white/20 hover:bg-white hover:text-[#002f47] font-medium text-sm transition-all px-6 py-3 rounded-full cursor-pointer hover:scale-[1.02]"
              >
                Choose Date & Time <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Date & Time Scheduler */}
        {step === 2 && (
          <div className="space-y-5">
            <p className="text-sm text-[#a3a3a3] leading-relaxed">
              Dr. Raghav is available Monday through Saturday. Please select your clinical window.
            </p>

            {/* Date Picker Grid */}
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[#a3a3a3] block mb-2.5">Available Dates</span>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                {bookingDates.map((d) => {
                  const valStr = formattedDateString(d);
                  const isSelected = date === valStr;
                  return (
                    <button
                      key={valStr}
                      type="button"
                      onClick={() => setDate(valStr)}
                      className={`flex flex-col items-center py-3.5 px-2 rounded-2xl text-center transition-all ${
                        isSelected 
                          ? "bg-white text-[#002f47] ring-1 ring-white" 
                          : "bg-white/5 hover:bg-white/8 text-white"
                      }`}
                    >
                      <span className={`text-[10px] font-mono tracking-wider ${isSelected ? "text-[#002f47]/80" : "text-white/50"}`}>
                        {getDayName(d)}
                      </span>
                      <span className="text-lg font-semibold tracking-tighter my-0.5 font-display">
                        {getDayNum(d)}
                      </span>
                      <span className={`text-[11px] font-medium ${isSelected ? "text-[#002f47]" : "text-white/80"}`}>
                        {getMonthName(d)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time Slot Picker Grid */}
            <div className="pt-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#a3a3a3] block mb-2.5">Preferred Time Block</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {timeSlots.map((slot) => {
                  const isSelected = timeSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`py-3 px-3 rounded-xl font-mono text-xs text-center transition-all ${
                        isSelected 
                          ? "bg-white text-[#002f47] ring-1 ring-white" 
                          : "bg-white/5 hover:bg-white/8 text-white"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10 mt-6">
              <button 
                onClick={handlePrevStep}
                type="button"
                className="text-xs text-white/50 hover:text-white transition-colors py-2"
              >
                Back to service
              </button>
              <button 
                onClick={handleNextStep}
                type="button"
                disabled={!date || !timeSlot}
                className="inline-flex items-center gap-1 border border-white/20 hover:bg-white hover:text-[#002f47] font-medium text-sm transition-all px-6 py-3 rounded-full cursor-pointer hover:scale-[1.02] disabled:opacity-40 disabled:pointer-events-none"
              >
                Enter Personal Info <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Contact & Intake Form */}
        {step === 3 && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-sm text-[#a3a3a3] leading-relaxed">
              We secure all clinical inquiries pathologically. Please double-check your contact coordinates.
            </p>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-[#a3a3a3] block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Yajat Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white/5 hover:bg-white/8 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/30 text-white placeholder-white/35 transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-[#a3a3a3] block mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 99887 76655"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-white/5 hover:bg-white/8 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/30 text-white placeholder-white/35 transition-all"
                  />
                </div>
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-[#a3a3a3] block mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. hello@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 hover:bg-white/8 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/30 text-white placeholder-white/35 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-[#a3a3a3] block mb-1">Specific Concern / Message (Optional)</label>
                <textarea
                  placeholder="e.g. orthodontic consultation, regular scaling, teeth whitening query"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-white/5 hover:bg-white/8 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/30 text-white placeholder-white/35 transition-all resize-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10 mt-6">
              <button 
                onClick={handlePrevStep}
                type="button"
                className="text-xs text-white/50 hover:text-white transition-colors py-2"
              >
                Back to scheduler
              </button>
              <button 
                type="submit"
                className="inline-flex items-center gap-1 bg-white text-[#002f47] font-semibold text-sm transition-all px-8 py-3 rounded-full cursor-pointer hover:scale-[1.03]"
              >
                Confirm Appointment <Check className="w-4 h-4 ml-1" />
              </button>
            </div>
          </form>
        )}

        {/* Step 4: Booking Success Ticket */}
        {step === 4 && (
          <div className="space-y-6 text-center py-4">
            <div className="w-14 h-14 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-7 h-7" />
            </div>
            
            <div>
              <h3 className="text-2xl font-normal font-display" style={{ fontFamily: "'Instrument Serif', serif" }}>
                Your Seat is Reserved
              </h3>
              <p className="text-sm text-[#c0c0c0] mt-1">
                An confirmation record has been sent to <span className="text-white font-medium">{email}</span>.
              </p>
            </div>

            {/* Rendered Clinical Ticket */}
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-5 text-left space-y-4 max-w-sm mx-auto relative overflow-hidden">
              <div className="absolute top-0 right-0 py-1.5 px-3 bg-white/10 font-mono text-[9px] uppercase tracking-widest text-[#d8d8d8] rounded-bl-xl border-l border-b border-white/10">
                Patient Pass
              </div>

              <div className="border-b border-white/10 pb-3">
                <span className="text-[10px] font-mono text-white/50 block">MEMBER CLINIC</span>
                <span className="text-sm font-medium tracking-wide">Raghav Dental Care, Jaipur</span>
              </div>

              <div className="grid grid-cols-2 gap-y-3.5 gap-x-2 text-xs">
                <div>
                  <span className="text-[10px] font-mono text-white/50 block">PATIENT NAME</span>
                  <span className="font-medium text-white/90">{name}</span>
                </div>
                <div>
                  <span className="text-[10px] font-mono text-white/50 block">TICKET ID</span>
                  <span className="font-mono font-medium text-white/90">RDC-{Math.floor(1000 + Math.random() * 9000)}</span>
                </div>
                <div>
                  <span className="text-[10px] font-mono text-white/50 block">TREATMENT MODULE</span>
                  <span className="font-medium text-white/90">
                    {DENTAL_SERVICES.find(s => s.id === service)?.name || "Restorative Dental"}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-mono text-white/50 block">SCHEDULED BLOCK</span>
                  <span className="font-mono font-medium text-white/90">
                    {date} at {timeSlot}
                  </span>
                </div>
              </div>

              <div className="border-t border-dashed border-white/20 pt-3.5 flex items-center justify-between text-[11px] text-white/50">
                <span>Please arrive 10m early.</span>
                <span className="font-mono font-semibold text-emerald-400">STATUS: VERIFIED</span>
              </div>
            </div>

            <div className="pt-4">
              <button 
                onClick={handleResetAndClose}
                type="button"
                className="border border-white/15 hover:bg-white/5 px-8 py-3 text-sm font-medium rounded-full transition-colors cursor-pointer"
              >
                Dismiss Window
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
