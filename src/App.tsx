/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Calendar, Clock, ArrowRight, Check, MapPin, Phone, 
  Sparkles, Heart, ShieldCheck, Sun, Layers, HelpCircle, 
  Award, Quote, CheckCircle, Send, Scroll, ShieldAlert,
  ChevronDown, HelpCircle as QuestionIcon, Play, Pause, Volume2, VolumeX
} from 'lucide-react';
import BookingModal from './components/BookingModal';
import { DENTAL_SERVICES, SMILE_GALLERY, DR_RAGHAV_BIO, CLINIC_CONTACT, CLINIC_FAQS } from './data';

type ActivePage = 'home' | 'about-lounge' | 'services' | 'doctor' | 'gallery' | 'contact';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [persistedBooking, setPersistedBooking] = useState<any | null>(null);
  
  // Extra interactive states
  const [activeGalleryCase, setActiveGalleryCase] = useState<string>(SMILE_GALLERY[0].id);
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Email inquiry states
  const [enquiryName, setEnquiryName] = useState('');
  const [enquiryEmail, setEnquiryEmail] = useState('');
  const [enquiryMsg, setEnquiryMsg] = useState('');
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);

  // Video and interactive playback controls
  const [videoMuted, setVideoMuted] = useState(true);
  const [videoPlaying, setVideoPlaying] = useState(true);

  const videoRef = useRef<HTMLVideoElement>(null);
  const showcaseVideoRef = useRef<HTMLVideoElement>(null);

  // Load existing booking from localStorage on boot
  useEffect(() => {
    try {
      const stored = localStorage.getItem('raghav_dental_booking');
      if (stored) {
        setPersistedBooking(JSON.parse(stored));
      }
    } catch (e) {
      console.warn("Storage item fetch failure", e);
    }
  }, []);

  // Update navbar indicator (Scroll Spy) as the user scrolls
  useEffect(() => {
    const sections = ['home', 'about-lounge', 'services', 'doctor', 'gallery', 'contact'] as const;
    
    const handleScrollSpy = () => {
      // Calculate Scroll Progress
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }

      // Identify Current Intersecting Section
      let activeSection: ActivePage = 'home';
      let minDistance = Infinity;

      sections.forEach((section) => {
        const el = document.getElementById(`section-${section}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Distance from top of viewport to top of section
          const distance = Math.abs(rect.top);
          
          if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= 100) {
            if (distance < minDistance) {
              minDistance = distance;
              activeSection = section;
            }
          }
        }
      });

      setActivePage(activeSection);
    };

    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    // Run initially to capture current height state
    handleScrollSpy();
    const timer = setTimeout(handleScrollSpy, 150);

    return () => {
      window.removeEventListener('scroll', handleScrollSpy);
      clearTimeout(timer);
    };
  }, []);

  // Video playback guard for Hero Section
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.warn("Hero background video playback deferred on low power mode", err);
      });
    }
    if (showcaseVideoRef.current) {
      showcaseVideoRef.current.play().catch((err) => {
        console.warn("Hero showcase video playback deferred on low power mode", err);
      });
    }
  }, []);

  const toggleVideoMute = () => {
    if (showcaseVideoRef.current) {
      const nextMuted = !showcaseVideoRef.current.muted;
      showcaseVideoRef.current.muted = nextMuted;
      setVideoMuted(nextMuted);
    }
  };

  const toggleVideoPlayback = () => {
    if (showcaseVideoRef.current) {
      if (videoPlaying) {
        showcaseVideoRef.current.pause();
        setVideoPlaying(false);
      } else {
        showcaseVideoRef.current.play().catch((err) => console.warn(err));
        setVideoPlaying(true);
      }
    }
  };

  const handleBookingSuccess = (appointment: any) => {
    try {
      localStorage.setItem('raghav_dental_booking', JSON.stringify(appointment));
      setPersistedBooking(appointment);
    } catch (e) {
      console.warn("Saving booking locally failed", e);
    }
  };

  const clearBooking = () => {
    try {
      localStorage.removeItem('raghav_dental_booking');
      setPersistedBooking(null);
    } catch (e) {
      console.warn("Clearing booking failed", e);
    }
  };

  const openBookingForService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setIsBookingOpen(true);
  };

  const triggerGeneralBooking = () => {
    setSelectedServiceId(undefined);
    setIsBookingOpen(true);
  };

  const handleEnquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!enquiryName || !enquiryEmail || !enquiryMsg) return;
    setEnquirySubmitted(true);
    setEnquiryName('');
    setEnquiryEmail('');
    setEnquiryMsg('');
    setTimeout(() => {
      setEnquirySubmitted(false);
    }, 6000);
  };

  // Smooth Scroll Trigger
  const handleScrollTo = (sectionId: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(`section-${sectionId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const renderServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-emerald-300" />;
      case 'Heart': return <Heart className="w-5 h-5 text-emerald-300" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-emerald-300" />;
      case 'Sun': return <Sun className="w-5 h-5 text-emerald-300" />;
      case 'Layers': return <Layers className="w-5 h-5 text-emerald-300" />;
      default: return <Heart className="w-5 h-5 text-emerald-300" />;
    }
  };

  const currentGalleryCase = SMILE_GALLERY.find(c => c.id === activeGalleryCase) || SMILE_GALLERY[0];

  return (
    <div className="relative min-h-screen text-white bg-[#000d16] flex flex-col justify-between selection:bg-emerald-500/30 selection:text-white">
      {/* Scroll Progress Bar at the top of viewport */}
      <div className="fixed top-0 left-0 right-0 h-[3.5px] bg-black/40 z-50 pointer-events-none" id="scroll-progress-bar-container">
        <div 
          className="h-full bg-gradient-to-r from-emerald-400 via-teal-300 to-white shadow-[0_0_10px_rgba(52,211,153,0.85)] transition-all duration-75 ease-out" 
          style={{ width: `${scrollProgress}%` }}
          id="scroll-progress-bar-fill"
        />
      </div>

      {/* 1. Global Header Navbar */}
      <header className="fixed top-0 left-0 right-0 z-45 border-b border-white/5 bg-[#000d16]/80 backdrop-blur-md">
        <div id="navbar-container" className="flex items-center justify-between px-6 sm:px-8 py-5 max-w-7xl mx-auto w-full">
          {/* Brand Logo & Est. year for premium feel */}
          <button 
            onClick={() => handleScrollTo('home')}
            className="flex items-baseline text-left focus:outline-none cursor-pointer group"
            id="nav-logo"
          >
            <h1 
              className="text-2xl sm:text-3xl tracking-tight text-white font-normal group-hover:text-emerald-300 transition-colors" 
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Raghav Dental Care
            </h1>
            <sup className="text-[9px] font-mono text-white/40 ml-1.5 uppercase tracking-wider">Est. 2016</sup>
          </button>

          {/* Scrolling Navigation Links (Including newly added sections for rich details) */}
          <nav className="hidden lg:flex items-center gap-7" id="desktop-nav">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about-lounge', label: 'Sanganer Lounge' },
              { id: 'services', label: 'Services' },
              { id: 'doctor', label: 'Dr. Raghav' },
              { id: 'gallery', label: 'Smile Gallery' },
              { id: 'contact', label: 'Contact Us' }
            ].map((section) => {
              const isActive = activePage === section.id;
              return (
                <button
                  key={section.id}
                  id={`nav-link-${section.id}`}
                  onClick={() => handleScrollTo(section.id)}
                  className={`text-[10px] uppercase tracking-widest font-mono font-semibold relative py-1 transition-all ${
                    isActive ? "text-emerald-300" : "text-white/60 hover:text-white"
                  }`}
                >
                  {section.label}
                  {isActive && (
                    <motion.div 
                      layoutId="activeIndicator"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-emerald-400 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Quick Booking Call-to-Action */}
          <div className="flex items-center gap-3">
            <button
              id="nav-booking-cta"
              onClick={triggerGeneralBooking}
              className="px-5 py-2.5 rounded-full text-[11px] uppercase tracking-widest font-mono text-white bg-white/5 border border-white/10 hover:border-emerald-400/50 hover:bg-emerald-500/10 active:scale-95 transition-all cursor-pointer"
            >
              Reserve Slot
            </button>

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Dropdown Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[74px] left-0 right-0 z-40 mx-4 p-5 bg-[#001422] border border-white/10 rounded-2xl flex flex-col gap-3 text-left lg:hidden"
            id="mobile-nav-panel"
          >
            {[
              { id: 'home', label: 'Home' },
              { id: 'about-lounge', label: 'Sanganer Lounge' },
              { id: 'services', label: 'Services' },
              { id: 'doctor', label: 'Dr. Raghav' },
              { id: 'gallery', label: 'Smile Gallery' },
              { id: 'contact', label: 'Contact Us' }
            ].map((section) => {
              const isActive = activePage === section.id;
              return (
                <button
                  key={section.id}
                  id={`mobile-nav-${section.id}`}
                  onClick={() => handleScrollTo(section.id)}
                  className={`text-xs font-semibold py-2.5 px-3.5 rounded-xl text-left transition-colors flex items-center justify-between ${
                    isActive ? "bg-emerald-500/15 text-emerald-300 border-l-2 border-emerald-400" : "text-white/70 hover:text-white"
                  }`}
                >
                  <span className="uppercase tracking-wider font-mono">{section.label}</span>
                  {isActive && <div className="w-1.5 h-1.5 bg-emerald-300 rounded-full" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scrolling Content Pages */}
      <main className="relative z-10 flex-grow flex flex-col w-full">
        
        {/* Persistent Floating Appointment Badge */}
        <div className="w-full flex justify-center px-4 relative z-20">
          <AnimatePresence>
            {persistedBooking && (
              <motion.div 
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="mt-24 w-full max-w-xl px-4"
                id="persisted-appointment-badge"
              >
                <div className="border border-emerald-500/20 bg-emerald-950/20 rounded-2xl px-5 py-4 text-xs flex items-center justify-between sm:gap-6 gap-3 backdrop-blur-xl">
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse" />
                    <div>
                      <p className="font-semibold text-emerald-400 tracking-wider uppercase text-[10px]">Jaipur Appointment Active</p>
                      <p className="text-white/80 text-[12px] mt-0.5">
                        {persistedBooking.serviceName} • {persistedBooking.date} at {persistedBooking.timeSlot}
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={clearBooking}
                    className="text-[10px] text-red-300 hover:text-red-200 uppercase tracking-widest font-mono underline hover:no-underline pl-3 border-l border-white/10"
                  >
                    Clear Pass
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* SECTION 1: HERO HOME (Aesthetic dual-column featuring highly visible Clinical Showcase video) */}
        <section 
          id="section-home" 
          className="relative min-h-screen lg:min-h-[95vh] flex items-center justify-center px-6 sm:px-8 pt-32 pb-24 overflow-hidden bg-gradient-to-b from-[#000d16] to-[#00060b]"
        >
          {/* Background Ambient Video with soft clinical transition */}
          <div className="absolute inset-0 w-full h-full object-cover z-0 overflow-hidden pointer-events-none opacity-50">
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter brightness-[0.85] contrast-[1.05]"
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
            />
            {/* Soft subtle overlay for high text contrast */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#000d16]/40 via-[#000d16]/70 to-[#000d16]" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center text-left">
            {/* Left Column: Typographic Value Proposition */}
            <div className="lg:col-span-6 space-y-8 max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-emerald-300 text-[10px] uppercase tracking-widest font-mono font-bold mb-4">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                  Premium Orthodontic Care in Jaipur
                </div>
                <h1 
                  className="text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-[-2px] text-white font-normal"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                  id="hero-main-title"
                >
                  Where <em className="not-italic text-emerald-300/95">healthy smiles</em> rise <br/>
                  <em className="not-italic text-white/50">through gentle care.</em>
                </h1>
              </motion.div>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="text-neutral-300 text-sm sm:text-base leading-relaxed"
                id="hero-subtext"
              >
                Devoted to precise orthodontic care, modern aesthetic mapping, and patient comfort. Bring your smile dreams to our premium state-of-the-art laboratory lounge in Sanganer, Jaipur.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
              >
                <button
                  id="hero-booking-cta"
                  onClick={triggerGeneralBooking}
                  className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 rounded-full font-mono text-xs uppercase tracking-widest font-semibold hover:scale-105 active:scale-95 duration-200 transition-all cursor-pointer text-center shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                >
                  Schedule Orthodontic Consult
                </button>
                
                <button
                  onClick={() => handleScrollTo('services')}
                  className="px-6 py-4 rounded-full text-xs font-mono uppercase tracking-widest text-white/80 hover:text-white border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all flex items-center justify-center gap-2 font-semibold"
                >
                  Our Services <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </div>

            {/* Right Column: Premium Interactive Showcase Video (Super Visible, Sleek Media Controls) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
              className="lg:col-span-6 w-full flex flex-col items-center lg:items-end justify-center"
            >
              <div 
                className="relative w-full max-w-xl aspect-[16/9] rounded-3xl overflow-hidden border-2 border-emerald-400/20 shadow-[0_20px_50px_rgba(0,0,0,0.6)] shadow-emerald-500/5 group hover:border-emerald-400/40 transition-all duration-500 bg-black/60"
                id="clinical-video-showcase-frame"
              >
                {/* Showcase Interactive Video */}
                <video
                  ref={showcaseVideoRef}
                  id="hero-interactive-showcase-video"
                  autoPlay
                  loop
                  muted={videoMuted}
                  playsInline
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.03] group-hover:scale-101 transition-transform duration-700"
                  src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
                />

                {/* Ambient dynamic shadow overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />

                {/* Live Status Badge */}
                <div className="absolute top-4 left-4 bg-black/75 backdrop-blur-md border border-white/10 px-3.5 py-1.5 rounded-full flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="text-[9px] font-mono tracking-widest text-emerald-300 uppercase font-semibold">Clinic Gallery Tour</span>
                </div>

                {/* Video Info Overlay */}
                <div className="absolute bottom-4 left-4 right-20 text-left pointer-events-none">
                  <h4 className="text-white text-base font-semibold tracking-wide drop-shadow-md">
                    Our Sanganer Clinic Lounge
                  </h4>
                  <p className="text-white/70 text-[9px] uppercase font-mono tracking-widest drop-shadow-sm mt-0.5">
                    Experience state-of-the-art gentle diagnostics
                  </p>
                </div>

                {/* Player Interactive Control Overlay */}
                <div className="absolute bottom-4 right-4 flex items-center gap-2.5">
                  <button
                    onClick={toggleVideoMute}
                    className="p-2.5 rounded-full bg-black/70 hover:bg-emerald-500 hover:text-neutral-950 text-white backdrop-blur-md border border-white/10 hover:border-emerald-400/40 transition-all cursor-pointer shadow-lg active:scale-90"
                    title={videoMuted ? "Unmute Sound" : "Mute Sound"}
                    type="button"
                  >
                    {videoMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  
                  <button
                    onClick={toggleVideoPlayback}
                    className="p-2.5 rounded-full bg-black/70 hover:bg-emerald-500 hover:text-neutral-950 text-white backdrop-blur-md border border-white/10 hover:border-emerald-400/40 transition-all cursor-pointer shadow-lg active:scale-90"
                    title={videoPlaying ? "Pause Tour" : "Play Tour"}
                    type="button"
                  >
                    {videoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Minimal caption under showcase box */}
              <div className="flex items-center gap-2 mt-4 text-[10px] font-mono text-emerald-400/90 tracking-widest uppercase">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>Interactively control our virtual clinical overview above</span>
              </div>
            </motion.div>
          </div>
        </section>


        {/* SECTION 2: NEW EXCLUSIVE SANGANER LOUNGE WITH 16:9 BANNER */}
        <section 
          id="section-about-lounge" 
          className="py-24 border-t border-white/5 relative bg-gradient-to-b from-[#000d16] via-[#00101b] to-[#000d16]"
        >
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Text Highlights */}
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-6 space-y-6 text-left"
              >
                <div>
                  <span className="text-xs uppercase tracking-widest text-emerald-400 font-mono">Premium Practice Ground</span>
                  <h2 className="text-4xl sm:text-5xl font-display mt-2 italic font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>
                    Our Premier Destination in Sanganer
                  </h2>
                  <div className="h-0.5 w-16 bg-emerald-500/30 mt-3" />
                </div>

                <p className="text-sm text-neutral-300 leading-relaxed font-body">
                  We are delighted to welcome patients to our beautifully renovated flagship diagnostic facility. Thoughtfully engineered to feel more like a tranquil retreat than a busy dental practice, we blend Scandinavian-style minimalist comforts with highly specialized diagnostic technology.
                </p>

                <div className="bg-white/[0.02] p-5 rounded-2xl border border-white/5 space-y-3">
                  <span className="text-xs font-mono uppercase tracking-widest text-emerald-300/80 block">Lounge Comfort Highlights:</span>
                  <ul className="space-y-2 text-xs text-neutral-400">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Quiet executive waiting suites with ambient air purification</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>On-demand herbal refreshments and organic coffees</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>High-speed open Wi-Fi & designated charging hubs</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-2 flex items-center gap-4.5">
                  <button
                    onClick={() => handleScrollTo('contact')}
                    className="text-xs font-mono text-emerald-400 hover:text-emerald-300 hover:underline transition-all flex items-center gap-1.5 font-semibold"
                  >
                    View Driving Coordinates <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>

              {/* 16:9 Welcoming Banner Image */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-6 relative rounded-3xl overflow-hidden border border-white/10 group shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
              >
                <img 
                  src="/src/assets/images/sanganer_clinic_interior_1781792154119.jpg" 
                  alt="Raghav Dental Care Sanganer Premium Lounge Interior" 
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[16/10] object-cover filter brightness-[0.95] group-hover:scale-105 duration-700 transition-all"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-5 right-5 text-left">
                  <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest bg-black/60 px-3 py-1 rounded-full border border-white/5">
                    Manglam Lounge, Sanganer
                  </span>
                  <p className="text-xs text-white/70 mt-1.5">Tranquility designed to put our orthodontic patients entirely at ease</p>
                </div>
              </motion.div>

            </div>
          </div>
        </section>


        {/* SECTION 3: PRECISION TREATMENT SOLUTIONS */}
        <section 
          id="section-services" 
          className="py-24 max-w-7xl mx-auto px-6 sm:px-8 w-full border-t border-white/5 relative"
        >
          <div className="mb-12 text-center lg:text-left">
            <span className="text-xs uppercase tracking-widest text-emerald-400 font-mono">Specialized Treatmen Suite</span>
            <h2 className="text-4xl sm:text-5xl font-display mt-2 italic font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>
              Our Signature Solutions
            </h2>
            <p className="text-sm text-neutral-300 mt-4 max-w-2xl leading-relaxed text-left">
              Integrating international diagnostic specifications, 3D dental mapping, and micro-invasive methodologies for precise smile configuration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DENTAL_SERVICES.map((s, idx) => (
              <motion.div 
                key={s.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] p-6 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-emerald-500/10 transition-colors">
                      {renderServiceIcon(s.iconName)}
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-widest bg-white/5 text-emerald-300 px-2.5 py-1 rounded-full">
                      {s.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-medium text-white mb-2 font-display italic" style={{ fontFamily: "'Instrument Serif', serif" }}>
                    {s.name}
                  </h3>
                  <p className="text-xs text-white/60 leading-relaxed mb-6">
                    {s.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs font-mono text-white/40">~ {s.duration}</span>
                  <button
                    onClick={() => openBookingForService(s.id)}
                    className="text-xs text-white group-hover:text-emerald-300 underline underline-offset-4 decoration-white/20 hover:decoration-emerald-300 transition-colors cursor-pointer inline-flex items-center gap-1 font-semibold"
                  >
                    Reserve Slot <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>


        {/* SECTION 4: DR RAGHAV PROFILES WITH INTEGRATED PORTRAIT IMAGE */}
        <section 
          id="section-doctor" 
          className="py-24 border-t border-white/5 relative bg-gradient-to-b from-transparent to-[#00101b]"
        >
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Doctor Portrait on Left column with 3D shadow hover */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-5 relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-transparent rounded-3xl blur-2xl opacity-40 group-hover:opacity-60 transition-opacity pointer-events-none" />
                <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-square shadow-[0_15px_40px_rgba(0,0,0,0.6)]">
                  <img 
                    src="/src/assets/images/dr_raghav_portrait_1781792121208.jpg" 
                    alt="Dr. Raghav Sharma specialist Orthodontist Jaipur" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter contrast-[1.05] brightness-[0.9] group-hover:scale-[1.03] duration-500 transition-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000d16] via-transparent to-transparent pointer-events-none" />
                  
                  {/* Badge */}
                  <div className="absolute bottom-5 left-5 right-5 text-left bg-[#000d16]/75 backdrop-blur-md border border-white/10 p-4 rounded-2xl">
                    <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block font-bold">Orthodontist In-Charge</span>
                    <h4 className="text-sm font-semibold text-white mt-1">Certified Invisalign Provider</h4>
                    <p className="text-[10px] text-white/50"> Rajasthan Dental Council Registered Surgeon</p>
                  </div>
                </div>
              </motion.div>

              {/* Dr. Raghav Narrative & Quote on Right column */}
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-7 space-y-6 text-left"
              >
                <div>
                  <span className="text-xs uppercase tracking-widest text-emerald-300 font-mono block">Our Chief Specialist Orthodontist</span>
                  <h2 className="text-5xl font-display mt-2 italic font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>
                    Meet {DR_RAGHAV_BIO.name}
                  </h2>
                  <p className="text-xs font-mono text-emerald-400 mt-1 uppercase tracking-wider">{DR_RAGHAV_BIO.credentials}</p>
                  <div className="h-0.5 w-16 bg-emerald-500/30 mt-3" />
                </div>

                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-body">
                  {DR_RAGHAV_BIO.bio}
                </p>

                {/* Achievements block */}
                <div className="space-y-3 pt-2">
                  <span className="text-xs font-mono uppercase tracking-widest text-white/40 block">Clinical Milestones & Qualifications</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-neutral-300">
                    {DR_RAGHAV_BIO.achievements.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 bg-white/[0.01] p-3 rounded-xl border border-white/5 shadow-sm">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quote block */}
                <div className="bg-white/[0.02] p-6 rounded-2xl border border-white/5 mt-4 relative">
                  <Quote className="absolute top-4 right-4 w-10 h-10 text-white/5 pointer-events-none" />
                  <p className="text-sm italic text-neutral-300 leading-relaxed font-serif" style={{ fontFamily: "'Instrument Serif', serif" }}>
                    "{DR_RAGHAV_BIO.quote}"
                  </p>
                </div>
              </motion.div>

            </div>
          </div>
        </section>


        {/* SECTION 5: INTERACTIVE SMILE GALLERY */}
        <section 
          id="section-gallery" 
          className="py-24 max-w-4xl mx-auto px-6 sm:px-8 w-full border-t border-white/5 relative"
        >
          <div className="text-center mb-10">
            <span className="text-xs uppercase tracking-widest text-emerald-400 font-mono">Restoration Outcomes</span>
            <h2 className="text-4xl sm:text-5xl font-display mt-2 italic font-normal animate-pulse-slow" style={{ fontFamily: "'Instrument Serif', serif" }}>
              Jaipur Smile Transformations
            </h2>
            <p className="text-xs text-white/50 mt-2 font-mono">Use the interactive sliding bar to examine progressive states</p>
          </div>

          {/* Gallery selection tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {SMILE_GALLERY.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveGalleryCase(item.id);
                  setSliderPosition(50); // reset comparison slider on case change
                }}
                className={`px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider font-mono transition-all ${
                  activeGalleryCase === item.id 
                    ? "bg-white text-neutral-950 shadow-md" 
                    : "bg-white/5 hover:bg-white/10 text-white/70"
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>

          {/* Swipe Interactive Box */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.01] p-6 space-y-4 shadow-lg">
            
            <div className="flex items-center justify-between text-xs text-white/50 border-b border-white/5 pb-3 font-mono">
              <span>Category: <strong className="text-emerald-300 font-medium">{currentGalleryCase.category}</strong></span>
              <span>Direct Diagnostic Log</span>
            </div>

            {/* Slider Comparison Frame */}
            <div className="relative h-60 min-h-[250px] bg-sky-950/20 rounded-2xl border border-white/5 overflow-hidden flex flex-col justify-between p-4">
              
              {/* Before Column representation on left half */}
              <div className="absolute inset-0 flex items-center justify-start pl-8 pr-1/2 select-none pointer-events-none bg-gradient-to-r from-red-500/[0.06] to-transparent">
                {sliderPosition > 20 && (
                  <div className="space-y-1.5 max-w-[200px] sm:max-w-xs transition-opacity duration-200">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-red-300 font-bold bg-red-950/60 px-2.5 py-1 rounded border border-red-500/20">
                      {currentGalleryCase.beforeLabel || "Initial State"}
                    </span>
                    <p className="text-xs sm:text-sm italic text-white/75 font-serif leading-tight">
                      Structural misalignment, crowded crowding.
                    </p>
                  </div>
                )}
              </div>

              {/* After Column representation on right half */}
              <div className="absolute inset-0 flex items-center justify-end pr-8 pl-1/2 select-none pointer-events-none bg-gradient-to-l from-emerald-500/[0.06] to-transparent">
                {sliderPosition < 80 && (
                  <div className="space-y-1.5 max-w-[200px] sm:max-w-xs text-right transition-opacity duration-200">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-emerald-300 font-bold bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-500/20 font-bold">
                      {currentGalleryCase.afterLabel || "Restored"}
                    </span>
                    <p className="text-xs sm:text-sm text-emerald-200 font-medium leading-tight font-display italic" style={{ fontFamily: "'Instrument Serif', serif" }}>
                      Proper symmetry, elegant alignment.
                    </p>
                  </div>
                )}
              </div>

              {/* Draggable Vertical Border Line */}
              <div 
                className="absolute top-0 bottom-0 w-[2px] bg-white bg-opacity-75 cursor-ew-resize z-20"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-neutral-950 border border-white flex items-center justify-center shadow-lg font-mono text-[10px] font-bold select-none cursor-ew-resize">
                  ↔
                </div>
              </div>

              {/* Range Input overlaid over comparison card */}
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={sliderPosition} 
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30"
                aria-label="Drag gallery comparison"
              />

              <div className="mt-auto w-full flex items-center justify-between text-[11px] text-white/40 font-mono relative z-10 pointer-events-none border-t border-white/5 pt-2">
                <span>Hold and slide to compare state</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> 100% Patient Delight
                </span>
              </div>
            </div>

            <p className="text-sm text-[#cccccc] leading-relaxed pt-2 font-body text-left">
              {currentGalleryCase.description}
            </p>
          </div>
        </section>


        {/* SECTION 6: HYGIENE STANDARDS + 3D TECH + ACCORDION FAQS */}
        <section 
          id="section-safety-faqs"
          className="py-24 border-t border-white/5 relative bg-[#000a11]"
        >
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* Hygiene standards and 3D Tech illustration on Left */}
              <div className="lg:col-span-5 space-y-6 text-left">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#a8a8a8] font-mono leading-none">Welfare Protocols</span>
                  <h3 className="text-3xl font-display mt-2 italic font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>
                    The Safe-Shield Standard
                  </h3>
                </div>

                {/* Technology scanning system illustration */}
                <div className="rounded-2xl overflow-hidden border border-white/15 relative bg-black/40 group shadow-md" id="digital-diagnostics-display">
                  <img 
                    src="/src/assets/images/dental_scanner_tech_1781792138395.jpg" 
                    alt="3D medical aligner modeling software diagnostics" 
                    referrerPolicy="no-referrer"
                    className="w-full aspect-video object-cover filter brightness-[0.8] group-hover:scale-102 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000a11] via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-widest bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-1 rounded">
                    3D Oral Scanner Integrated
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-xl border border-white/5 bg-white/[0.01] space-y-1">
                    <div className="flex items-center gap-2 text-emerald-300 font-semibold text-xs font-mono uppercase tracking-wide">
                      <ShieldAlert className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Infection Control Protocols</span>
                    </div>
                    <p className="text-xs text-white/60 leading-relaxed">
                      Adhering strictly to WHO rules. Class B autoclave vacuum sterilization is run between every diagnostic consult.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-white/5 bg-white/[0.01] space-y-1">
                    <div className="flex items-center gap-2 text-emerald-300 font-semibold text-xs font-mono uppercase tracking-wide">
                      <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Low Radiation Digital radiography</span>
                    </div>
                    <p className="text-xs text-white/60 leading-relaxed">
                      Our digital diagnostic x-ray apparatus minimizes patient exposure while tracking roots in real-time.
                    </p>
                  </div>
                </div>
              </div>

              {/* Interactive Accordion FAQs on Right side */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <div>
                  <span className="text-xs uppercase tracking-widest text-emerald-400 font-mono">Patient Queries</span>
                  <h3 className="text-3xl font-display mt-2 italic font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>
                    Commonly Asked FAQ
                  </h3>
                </div>

                <div className="space-y-3">
                  {CLINIC_FAQS.map((faq, idx) => {
                    const isExpanded = expandedFaqIndex === idx;
                    return (
                      <div 
                        key={idx}
                        className="rounded-2xl border border-white/5 bg-[#00101b] hover:border-white/10 overflow-hidden transition-all duration-300 shadow-sm"
                      >
                        <button
                          onClick={() => setExpandedFaqIndex(isExpanded ? null : idx)}
                          className="w-full px-6 py-4.5 flex items-center justify-between text-left transition-colors"
                          type="button"
                        >
                          <span className="text-xs sm:text-sm font-semibold text-white/95">
                            {faq.question}
                          </span>
                          <ChevronDown 
                            className={`w-4 h-4 text-white/50 transition-transform duration-300 shrink-0 ml-3 ${
                              isExpanded ? "rotate-180 text-emerald-400" : ""
                            }`} 
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: "easeInOut" }}
                            >
                              <div className="px-6 pb-5 pt-1.5 text-xs text-neutral-300 leading-relaxed border-t border-white/5">
                                {faq.answer}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        </section>


        {/* SECTION 7: CLINIC DRIVING COORDINATES & CONTACT INQUIRY DISPATCH FORM */}
        <section 
          id="section-contact" 
          className="py-24 max-w-7xl mx-auto px-6 sm:px-8 w-full border-t border-white/5 relative"
        >
          <div className="mb-12 text-center sm:text-left">
            <span className="text-xs uppercase tracking-widest text-[#a8a8a8] font-mono leading-none">Diagnostic Locations</span>
            <h2 className="text-4xl sm:text-5xl font-display mt-2 italic font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>
              Reach Us at Sanganer
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Contact coordinates panel on left */}
            <div className="lg:col-span-6 space-y-4 text-left">
              <p className="text-sm text-neutral-300 leading-relaxed">
                Raghav Dental Care is strategically situated at **Shop-FF05, Manglam in Sanganer**, on the primary Aananda Road intersection. Our clinic provides excellent street level accessibility, open-air dedicated patient parking, and step-free disabled access.
              </p>

              <div className="space-y-4 pt-2">
                
                {/* Sanganer Address Card */}
                <div className="flex items-start gap-3.5 bg-[#00101b] p-5 rounded-2xl border border-white/5">
                  <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-white/45 block">CLINICAL HEADQUARTERS</span>
                    <span className="text-xs text-white leading-relaxed block mt-1.5">
                      {CLINIC_CONTACT.address}
                    </span>
                  </div>
                </div>

                {/* Dial-in Link */}
                <a 
                  href={`tel:${CLINIC_CONTACT.phone.replace(/\s+/g, '')}`}
                  className="flex items-start gap-3.5 bg-[#00101b] p-5 rounded-2xl border border-white/5 hover:border-emerald-500/20 hover:bg-emerald-500/[0.01] transition-all block group"
                >
                  <Phone className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5 group-hover:scale-105 transition-transform" />
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-white/45 block">MOBILE & FAX CODES</span>
                    <span className="text-xs text-white leading-relaxed block mt-1.5 font-mono font-bold">
                      {CLINIC_CONTACT.phone} / {CLINIC_CONTACT.secPhone}
                    </span>
                    <span className="text-[10px] text-emerald-400 font-mono mt-1 block">Tap to make a direct clinical call</span>
                  </div>
                </a>

                {/* Schedule times & timings */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-[#00101b] p-4 rounded-xl border border-white/5">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-white/45 block">EMAIL ENQUIRIES</span>
                    <span className="text-xs text-white mt-1.5 block break-all font-mono">
                      {CLINIC_CONTACT.email}
                    </span>
                  </div>
                  <div className="bg-[#00101b] p-4 rounded-xl border border-white/5">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-white/45 block">HOURS SCHEDULE</span>
                    <p className="text-xs text-white mt-1.5 leading-normal">
                      {CLINIC_CONTACT.timings}
                    </p>
                    <span className="text-[10px] text-red-300 font-mono mt-1 block">
                      {CLINIC_CONTACT.closed}
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Email Dispatch Form on Right */}
            <div className="lg:col-span-6 bg-[#00101b] p-6 sm:p-8 rounded-3xl border border-white/10 space-y-5 text-left shadow-lg">
              <span className="text-xs font-mono uppercase tracking-widest text-white/50 block">Direct Clinic Inbox</span>
              
              {enquirySubmitted ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-white block">Form Transmitted Successfully</span>
                    <p className="text-xs text-white/60 leading-normal max-w-sm mx-auto mt-1">
                      Our front office in Sanganer will reach you back at <strong className="text-white">yajatpro23@gmail.com</strong> or your coordinates shortly.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="space-y-4">
                  <div>
                    <label className="text-[9px] font-mono uppercase tracking-wider text-white/40 block mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Yajat Sharma"
                      value={enquiryName}
                      onChange={(e) => setEnquiryName(e.target.value)}
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-400/50 text-white placeholder-white/30 transition-all font-body"
                    />
                  </div>

                  <div>
                    <label className="text-[9px] font-mono uppercase tracking-wider text-white/40 block mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. yajatpro23@gmail.com"
                      value={enquiryEmail}
                      onChange={(e) => setEnquiryEmail(e.target.value)}
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-400/50 text-white placeholder-white/30 transition-all font-body font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-[9px] font-mono uppercase tracking-wider text-white/40 block mb-1">Your Clinical Concern</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Briefly state your concern (e.g. clear aligners, orthodontic treatment, checkup schedule slots)."
                      value={enquiryMsg}
                      onChange={(e) => setEnquiryMsg(e.target.value)}
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-emerald-400/50 text-white placeholder-white/30 transition-all resize-none font-body"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 text-xs font-mono uppercase tracking-widest font-semibold rounded-full hover:scale-[1.01] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    Transmit Query <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>

          </div>
        </section>

      </main>

      {/* GLOBAL FOOTER */}
      <footer className="relative z-10 py-12 px-6 border-t border-white/5 bg-black/55 text-white/40 text-[10px] font-mono uppercase tracking-widest">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left space-y-1.5">
            <span>© 2026 Raghav Dental Care • Jaipur, India.</span>
            <span className="block text-[8px] text-white/20 uppercase tracking-widest">Premium Orthodontic Lounge Framework</span>
          </div>
          <div className="flex flex-wrap gap-4 sm:gap-6 justify-center">
            <span>Sterilization Absolute Shield</span>
            <span>•</span>
            <button onClick={() => handleScrollTo('contact')} className="hover:text-white transition-colors cursor-pointer">
              Driving Location Maps
            </button>
          </div>
        </div>
      </footer>

      {/* Outpatient Booking Dialog Panel */}
      <AnimatePresence>
        {isBookingOpen && (
          <BookingModal
            isOpen={isBookingOpen}
            selectedServiceId={selectedServiceId}
            onClose={() => setIsBookingOpen(false)}
            onSuccess={handleBookingSuccess}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
