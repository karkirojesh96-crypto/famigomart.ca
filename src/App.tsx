/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useInView, useSpring } from 'motion/react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { 
  ChevronRight, 
  ChevronDown,
  Mail,
  MapPin, 
  Phone, 
  MessageCircle, 
  Star, 
  ArrowRight, 
  Menu, 
  X,
  ArrowUpRight,
  Truck,
  ShieldCheck,
  Zap,
  Warehouse
} from 'lucide-react';

import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// --- Types ---
interface Category {
  id: string;
  title: string;
  image: string;
  description: string;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
}

// --- Constants ---
const CATEGORIES: Category[] = [
  {
    id: 'bedroom',
    title: 'Bedroom',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=2070&auto=format&fit=crop',
    description: 'Sanctuaries of rest and elegance.'
  },
  {
    id: 'living-room',
    title: 'Living Room',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=2070&auto=format&fit=crop',
    description: 'Where comfort meets contemporary design.'
  },
  {
    id: 'mattresses',
    title: 'Mattresses & Others',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop',
    description: 'The foundation of a perfect night.'
  }
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "James Anderson",
    role: "Homeowner, Cornwall",
    content: "The quality of the furniture is exceptional. We saved nearly $1,200 on our living room set compared to the local mall prices. Truly premium experience.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=james"
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    role: "Interior Designer",
    content: "As a designer, I'm picky about craftsmanship. FamigoMart delivers manufacturer-direct quality that rivals high-end boutiques at a fraction of the cost.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    id: 3,
    name: "Michael Chen",
    role: "New Homeowner",
    content: "The warehouse outlet in Cornwall is a hidden gem. The staff was knowledgeable and the delivery was seamless. Highly recommend for anyone looking to furnish a new home.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=michael"
  }
];

// --- Components ---

const Logo = ({ className = "" }: { className?: string }) => (
  <a href="#catalogue" className={`flex items-center gap-3 hover:opacity-80 transition-opacity ${className}`}>
    <div className="relative group">
      <motion.div 
        className="w-10 h-10 border border-brand-gold/50 flex items-center justify-center relative z-10 bg-brand-black"
        whileHover={{ scale: 1.05 }}
      >
        <span className="font-serif text-brand-gold font-bold text-xl tracking-tighter">F</span>
        <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-brand-gold" />
        <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-brand-gold" />
      </motion.div>
      <div className="absolute inset-0 bg-brand-gold/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>
    <span className="text-xl font-serif font-bold tracking-[0.2em] text-white">FAMIGOMART</span>
  </a>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      role="navigation"
      aria-label="Main Navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-brand-black/80 backdrop-blur-md py-4' : 'bg-transparent py-8'}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Logo />
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-12">
          {['Catalogue', 'Categories', 'AI Studio', 'Showroom'].map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase().replace(/ /g, '-')}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm uppercase tracking-widest hover:text-brand-gold transition-colors"
            >
              {item}
            </motion.a>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => window.open('https://www.google.com/maps/dir/?api=1&destination=365+Eleventh+St+E+Cornwall+ON+K6H+2Y8', '_blank')}
            aria-label="Visit our Cornwall outlet on Google Maps"
            className="group relative px-8 py-3 bg-brand-black text-brand-gold font-bold text-xs uppercase tracking-widest rounded-sm border border-brand-gold/50 hover:border-brand-gold transition-all duration-500 overflow-hidden"
          >
            <span className="relative z-10 group-hover:text-brand-black transition-colors duration-500">Visit Outlet</span>
            <div className="absolute inset-0 bg-brand-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-brand-white p-2 hover:text-brand-gold transition-colors" 
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-menu"
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-brand-black z-[60] flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-16">
              <Logo />
              <button 
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 hover:text-brand-gold transition-colors"
              >
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col gap-8">
              {['Catalogue', 'Categories', 'AI Studio', 'Showroom'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(/ /g, '-')}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-4xl font-serif hover:text-brand-gold transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
            <button 
              onClick={() => {
                window.open('https://www.google.com/maps/dir/?api=1&destination=365+Eleventh+St+E+Cornwall+ON+K6H+2Y8', '_blank');
                setMobileMenuOpen(false);
              }}
              aria-label="Visit our Cornwall outlet on Google Maps"
              className="mt-auto w-full py-6 bg-brand-gold text-brand-black font-bold text-xl uppercase tracking-widest rounded-sm"
            >
              Visit Outlet
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showContact, setShowContact] = useState(false);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const slides = [
    {
      eyebrow: "The Living Collection",
      title: <>Elegance in <span className="text-brand-gold italic">Every Detail</span></>,
      desc: "Experience the pinnacle of comfort with our direct-from-manufacturer living room sets. 40% less than retail, 100% more luxury.",
      img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=2070&auto=format&fit=crop"
    },
    {
      eyebrow: "The Bedroom Sanctuary",
      title: <>Rest in <span className="text-brand-gold italic">Pure Opulence</span></>,
      desc: "Transform your nights with our premium bedroom collections. No middleman, just direct savings and designer quality.",
      img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=2070&auto=format&fit=crop"
    },
    {
      eyebrow: "The Dining Experience",
      title: <>Crafted for <span className="text-brand-gold italic">Memories</span></>,
      desc: "Host with confidence. Our dining sets combine artisanal craftsmanship with warehouse pricing for the ultimate home upgrade.",
      img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (latest < 0.33) setCurrentSlide(0);
      else if (latest < 0.66) setCurrentSlide(1);
      else setCurrentSlide(2);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  useGSAP(() => {
    gsap.utils.toArray(".hero-bg").forEach((bg: any) => {
      gsap.fromTo(bg, 
        { scale: 1.15, x: -10, y: -5, rotate: 0.01 },
        { 
          scale: 1.05, 
          x: 10, 
          y: 5, 
          duration: 20, 
          repeat: -1, 
          yoyo: true, 
          ease: "sine.inOut" 
        }
      );
    });

    // Atmospheric Glow Animation
    gsap.to(".atmospheric-glow", {
      x: "20%",
      y: "10%",
      duration: 15,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }, { scope: containerRef });

  return (
    <section id="catalogue" ref={containerRef} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden bg-brand-black">
        {/* Film Grain Texture Overlay */}
        <div className="absolute inset-0 z-40 pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

        {/* Atmospheric Glow Layer */}
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
          <div className="atmospheric-glow absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.08)_0%,transparent_50%)] blur-[120px]" />
        </div>

        {/* Background Layer */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute inset-0"
          >
            {/* Cinematic Multi-Layer Overlays */}
            <div className="absolute inset-0 z-10">
              {/* Central Focus Gradient */}
              <div className="absolute inset-0 bg-brand-black/40" />
              {/* Bottom Grounding Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-brand-black/40" />
              {/* Subtle Vignette */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />
            </div>

            <img 
              src={slides[currentSlide].img} 
              alt="Luxury Interior" 
              className="hero-bg w-full h-full object-cover scale-110 will-change-transform"
            />
          </motion.div>
        </AnimatePresence>

        {/* Content Layer */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 w-full text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 1.05 }}
              transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              className="max-w-3xl mx-auto"
            >
              <span className="inline-block text-brand-gold uppercase tracking-[0.5em] text-[10px] md:text-[12px] mb-4 md:mb-6 font-bold drop-shadow-lg">
                {slides[currentSlide].eyebrow}
              </span>
              <h1 className="text-4xl md:text-8xl font-serif font-bold leading-[1.1] mb-6 md:mb-10 text-white drop-shadow-2xl">
                {slides[currentSlide].title}
              </h1>
              <p className="text-sm md:text-xl text-white/90 max-w-2xl mx-auto mb-10 md:mb-14 font-light leading-relaxed drop-shadow-lg">
                {slides[currentSlide].desc}
              </p>
              <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
                <button 
                  onClick={() => window.open('https://www.google.com/maps/dir/?api=1&destination=365+Eleventh+St+E+Cornwall+ON+K6H+2Y8', '_blank')}
                  className="w-full md:w-auto group relative px-10 md:px-16 py-4 md:py-5 bg-brand-gold text-brand-black font-bold uppercase tracking-widest rounded-sm overflow-hidden transition-all duration-300 hover:scale-105 gold-glow text-[10px] md:text-xs"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <MapPin size={16} /> Visit Outlet
                  </span>
                  <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                </button>
                
                <div className="relative w-full md:w-auto">
                  <button 
                    onClick={() => setShowContact(!showContact)}
                    className="w-full md:w-auto px-10 md:px-16 py-4 md:py-5 border-2 border-white/30 text-white font-bold uppercase tracking-widest rounded-sm hover:bg-white hover:text-brand-black transition-all duration-300 text-[10px] md:text-xs backdrop-blur-sm flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={16} /> {showContact ? 'Close Contact' : 'WhatsApp Us'}
                  </button>

                  <AnimatePresence>
                    {showContact && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.9 }}
                        className="absolute top-full mt-4 left-0 right-0 md:left-auto md:right-0 md:w-72 glass p-6 rounded-sm z-50 text-left"
                      >
                        <div className="space-y-4">
                          <div>
                            <span className="text-[10px] text-brand-gold uppercase tracking-widest block mb-1">WhatsApp / Text</span>
                            <a href="https://wa.me/13435859884" target="_blank" className="text-lg font-bold hover:text-brand-gold transition-colors">+1 (343) 585-9884</a>
                          </div>
                          <div className="pt-4 border-t border-white/10">
                            <span className="text-[10px] text-brand-gold uppercase tracking-widest block mb-1">Email Us</span>
                            <a href="mailto:info@famigomart.com" className="flex items-center gap-2 text-sm hover:text-brand-gold transition-colors">
                              <Mail size={14} /> info@famigomart.com
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress Bar Guide */}
        <div className="absolute bottom-0 left-0 w-full h-1.5 bg-white/10 z-50">
          <motion.div 
            style={{ scaleX: scrollYProgress }}
            className="h-full bg-brand-gold origin-left shadow-[0_0_15px_rgba(201,168,76,0.8)]"
          />
        </div>

        {/* Slide Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-8 z-30">
          {slides.map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-2 group cursor-pointer">
              <div
                className={`w-12 md:w-20 h-[2px] transition-all duration-300 ${currentSlide === i ? 'bg-brand-gold shadow-[0_0_15px_rgba(201,168,76,0.6)] scale-x-110' : 'bg-white/20 hover:bg-white/40'}`}
              />
              <span className={`text-[10px] font-serif tracking-widest transition-all duration-300 ${currentSlide === i ? 'text-brand-gold' : 'text-white/40'}`}>
                0{i + 1}
              </span>
            </div>
          ))}
        </div>

        {/* Scroll Prompt */}
        <motion.div 
          style={{ opacity: useTransform(scrollYProgress, [0, 0.05], [1, 0]) }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-white/40"
        >
          <span className="text-[8px] uppercase tracking-[0.4em] font-bold text-brand-gold">Discover More</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center"
          >
            <ChevronDown size={20} className="text-brand-gold" />
            <div className="w-[1px] h-12 bg-gradient-to-b from-brand-gold via-brand-gold/50 to-transparent mt-[-4px]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const AIDesignStudio = () => {
  const [prompt, setPrompt] = useState("");
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState<{role: string, text: string}[]>([]);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const loadingMessages = [
    "Analyzing your request...",
    "Sketching initial concepts...",
    "Selecting premium materials...",
    "Applying cinematic lighting...",
    "Finalizing high-res render..."
  ];

  useEffect(() => {
    let msgInterval: NodeJS.Timeout;
    let progInterval: NodeJS.Timeout;

    if (isGenerating) {
      msgInterval = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % loadingMessages.length);
      }, 2500);

      progInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 98) return prev;
          const increment = Math.random() * (prev > 80 ? 1 : 5);
          return Math.min(98, prev + increment);
        });
      }, 400);
    } else {
      setLoadingStep(0);
      setProgress(0);
    }

    return () => {
      clearInterval(msgInterval);
      clearInterval(progInterval);
    };
  }, [isGenerating]);

  const generateImage = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: [{ parts: [{ text: `A photorealistic, high-end luxury furniture piece: ${prompt}. Cinematic lighting, 8k resolution, minimalist interior.` }] }],
        config: { imageConfig: { aspectRatio: "1:1", imageSize: "1K" } }
      });
      
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          setGeneratedImage(`data:image/png;base64,${part.inlineData.data}`);
          break;
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const generateVideo = async () => {
    if (!generatedImage) return;
    setIsGenerating(true);
    try {
      const base64Data = generatedImage.split(',')[1];
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: 'A slow cinematic camera pan around this luxury furniture piece in a modern living room.',
        image: {
          imageBytes: base64Data,
          mimeType: 'image/png',
        },
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 5000));
        operation = await ai.operations.getVideosOperation({operation: operation});
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const response = await fetch(downloadLink, {
          method: 'GET',
          headers: { 'x-goog-api-key': process.env.GEMINI_API_KEY! },
        });
        const blob = await response.blob();
        setVideoUrl(URL.createObjectURL(blob));
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const sendMessage = async () => {
    if (!chatInput) return;
    const newHistory = [...chatHistory, { role: 'user', text: chatInput }];
    setChatHistory(newHistory);
    setChatInput("");
    
    try {
      const chat = ai.chats.create({
        model: "gemini-3.1-pro-preview",
        config: { systemInstruction: "You are a luxury interior design consultant for FamigoMart. Help users plan their space and choose furniture." }
      });
      const response = await chat.sendMessage({ message: chatInput });
      setChatHistory([...newHistory, { role: 'model', text: response.text || "I'm sorry, I couldn't process that." }]);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <section id="ai-studio" className="py-32 px-6 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-brand-gold uppercase tracking-[0.3em] text-xs mb-4 block">Innovation</span>
          <h2 className="text-5xl md:text-6xl font-serif font-bold mb-6">AI Design Studio</h2>
          <p className="text-white/40 max-w-2xl mx-auto">Visualize your dream space with our advanced AI tools. Generate furniture, create cinematic previews, and consult with our AI designer.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Image & Video Generation */}
          <div className="glass p-6 md:p-10 rounded-sm">
            <h3 className="text-xl md:text-2xl font-serif font-bold mb-6 md:mb-8 flex items-center gap-3">
              <Zap className="text-brand-gold" /> Visualize Your Vision
            </h3>
            <div className="space-y-4 md:space-y-6">
              <div className="relative">
                <input 
                  type="text" 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe your dream furniture" 
                  className="w-full bg-white/5 border border-white/10 rounded-sm py-3 md:py-4 px-4 md:px-6 focus:outline-none focus:border-brand-gold transition-colors text-sm"
                />
                <button 
                  onClick={generateImage}
                  disabled={isGenerating}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-brand-gold text-brand-black px-3 md:px-4 py-1.5 md:py-2 rounded-sm font-bold text-[10px] md:text-xs uppercase tracking-widest disabled:opacity-50 flex items-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <div className="w-3 h-3 border-2 border-brand-black border-t-transparent rounded-full animate-spin" />
                      <span>Processing</span>
                    </>
                  ) : 'Generate'}
                </button>
              </div>

              <div className="aspect-square bg-white/5 rounded-sm overflow-hidden flex items-center justify-center border border-white/10 relative">
                {generatedImage ? (
                  <img src={generatedImage} alt="Generated Furniture" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-white/20 text-center p-6 md:p-8">
                    <Warehouse size={32} className="md:size-12 mx-auto mb-4 opacity-10" />
                    <p className="text-xs md:text-sm">Your AI-generated masterpiece will appear here.</p>
                  </div>
                )}
                
                <AnimatePresence>
                  {isGenerating && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-brand-black/80 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center"
                    >
                      <div className="relative mb-8">
                        <motion.div 
                          animate={{ rotate: 360 }}
                          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                          className="w-24 h-24 md:w-32 md:h-32 border border-brand-gold/20 rounded-full"
                        />
                        <motion.div 
                          animate={{ rotate: -360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          className="absolute inset-2 border-2 border-brand-gold border-t-transparent rounded-full"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Zap className="text-brand-gold animate-pulse" size={32} />
                        </div>
                      </div>

                      <div className="w-full max-w-[240px] space-y-4">
                        <div className="flex justify-between items-end mb-1">
                          <motion.span 
                            key={loadingStep}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-[10px] uppercase tracking-[0.2em] text-brand-gold font-bold"
                          >
                            {loadingMessages[loadingStep]}
                          </motion.span>
                          <span className="text-[10px] font-mono text-white/40">{Math.round(progress)}%</span>
                        </div>
                        <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-brand-gold"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ type: "spring", bounce: 0, duration: 0.5 }}
                          />
                        </div>
                        <p className="text-[9px] text-white/30 italic">Our AI is crafting luxury specifically for you.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {generatedImage && !videoUrl && (
                <button 
                  onClick={generateVideo}
                  disabled={isGenerating}
                  className="w-full py-3 md:py-4 border border-brand-gold text-brand-gold font-bold uppercase tracking-widest text-[10px] md:text-xs hover:bg-brand-gold hover:text-brand-black transition-all"
                >
                  Create Cinematic Video Preview
                </button>
              )}

              {videoUrl && (
                <div className="mt-6 md:mt-8">
                  <h4 className="text-[10px] md:text-xs uppercase tracking-widest text-brand-gold mb-4">Cinematic Preview</h4>
                  <video src={videoUrl} controls className="w-full rounded-sm border border-white/10" />
                </div>
              )}
            </div>
          </div>

          {/* AI Consultant Chat */}
          <div className="glass p-6 md:p-10 rounded-sm flex flex-col h-[500px] md:h-[700px]">
            <h3 className="text-xl md:text-2xl font-serif font-bold mb-6 md:mb-8 flex items-center gap-3">
              <Star className="text-brand-gold" /> Design Consultant
            </h3>
            <div className="flex-1 overflow-y-auto space-y-4 mb-6 md:mb-8 pr-2 md:pr-4 custom-scrollbar">
              {chatHistory.length === 0 && (
                <div className="text-white/20 text-center mt-12 md:mt-20">
                  <MessageCircle size={32} className="md:size-12 mx-auto mb-4 opacity-10" />
                  <p className="text-xs md:text-sm">Ask our AI consultant about styles, materials, or space planning.</p>
                </div>
              )}
              {chatHistory.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] md:max-w-[80%] p-3 md:p-4 rounded-sm text-xs md:text-sm leading-relaxed ${msg.role === 'user' ? 'bg-brand-gold text-brand-black font-medium' : 'bg-white/5 border border-white/10 text-white/70'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
            <div className="relative">
              <input 
                type="text" 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ask your designer..." 
                className="w-full bg-white/5 border border-white/10 rounded-sm py-3 md:py-4 px-4 md:px-6 focus:outline-none focus:border-brand-gold transition-colors text-sm"
              />
              <button 
                onClick={sendMessage}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-gold"
              >
                <ArrowRight size={18} md:size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const TrustBar = () => {
  const showcaseItems = [
    { text: "No Middleman", img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=100&auto=format&fit=crop" },
    { text: "Direct Sourcing", img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=100&auto=format&fit=crop" },
    { text: "40% Savings", img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=100&auto=format&fit=crop" },
    { text: "Cornwall Outlet", img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=100&auto=format&fit=crop" }
  ];

  return (
    <div className="bg-brand-black/80 backdrop-blur-md py-3 md:py-4 overflow-hidden border-y border-white/5 relative z-40">
      <div className="flex whitespace-nowrap animate-marquee-slow">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="flex items-center gap-12 md:gap-20 px-10">
            {showcaseItems.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 group cursor-default">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden border border-brand-gold/30 grayscale group-hover:grayscale-0 transition-all duration-500">
                  <img src={item.img} alt="" className="w-full h-full object-cover" />
                </div>
                <span className="text-white/60 group-hover:text-brand-gold font-bold uppercase tracking-[0.2em] text-[9px] md:text-[11px] transition-colors duration-500">
                  {item.text}
                </span>
                <Star size={8} className="text-brand-gold/30" fill="currentColor" />
              </div>
            ))}
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee-slow {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-slow {
          animation: marquee-slow 50s linear infinite;
        }
      `}</style>
    </div>
  );
};

const Categories = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % CATEGORIES.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + CATEGORIES.length) % CATEGORIES.length);
  };

  return (
    <section id="categories" className="py-32 px-6 bg-[#0F0F0F]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="text-left">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand-gold uppercase tracking-[0.3em] text-xs mb-4 block"
            >
              Collections
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-serif font-bold"
            >
              Explore Our Categories
            </motion.h2>
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={prev}
              className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:border-brand-gold transition-colors group"
              aria-label="Previous Category"
            >
              <ChevronRight className="rotate-180 group-hover:-translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={next}
              className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:border-brand-gold transition-colors group"
              aria-label="Next Category"
            >
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        <div className="relative h-[500px] md:h-[700px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <div className="group relative w-full h-full overflow-hidden rounded-sm cursor-pointer transition-all duration-700 hover:shadow-[0_0_80px_rgba(212,175,55,0.15)]">
                <div className="absolute inset-0 bg-brand-black/20 group-hover:bg-brand-black/40 transition-colors duration-500 z-10" />
                <img 
                  src={CATEGORIES[currentIndex].image} 
                  alt={`Luxury ${CATEGORIES[currentIndex].title} furniture collection`} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 border border-brand-gold/0 group-hover:border-brand-gold/40 transition-all duration-500 z-20 m-4 md:m-8" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 z-30">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <h3 className="text-4xl md:text-6xl font-serif font-bold mb-4">{CATEGORIES[currentIndex].title}</h3>
                    <p className="text-white/70 text-lg md:text-xl mb-8 max-w-2xl">{CATEGORIES[currentIndex].description}</p>
                    <button 
                      aria-label={`View ${CATEGORIES[currentIndex].title} Collection`}
                      className="flex items-center gap-3 text-brand-gold uppercase tracking-[0.2em] text-sm font-bold group/btn"
                    >
                      View Collection <ArrowRight size={18} className="group-hover/btn:translate-x-2 transition-transform" />
                    </button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-3 mt-12">
          {CATEGORIES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-1 transition-all duration-500 rounded-full ${
                currentIndex === index ? 'w-16 bg-brand-gold' : 'w-4 bg-white/10 hover:bg-white/30'
              }`}
              aria-label={`Go to ${CATEGORIES[index].title} category`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-32 px-6 bg-[#080808] relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-gold/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-gold/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-brand-gold uppercase tracking-[0.4em] text-[10px] md:text-xs mb-4 block font-bold"
          >
            The Famigo Standard
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-serif font-bold mb-6 text-gradient-gold"
          >
            Three-Step Furnishing
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-white/40 mt-4 max-w-2xl mx-auto font-light leading-relaxed"
          >
            We've redefined the luxury furniture experience. By eliminating the middleman, we bring you artisanal quality without the designer markup.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {[
            { 
              step: "01", 
              title: "Direct Sourcing", 
              desc: "We skip the middlemen and source directly from top-tier manufacturers worldwide, ensuring the best quality for years to come.",
              icon: <Warehouse className="text-brand-gold/40" size={32} />
            },
            { 
              step: "02", 
              title: "Warehouse Model", 
              desc: "By operating out of our Cornwall warehouse, we eliminate massive retail overhead costs and pass every cent of savings to you.",
              icon: <Zap className="text-brand-gold/40" size={32} />
            },
            { 
              step: "03", 
              title: "40% Savings", 
              desc: "Premium quality, warehouse prices, and a 3-year premium warranty. Luxury is finally accessible.",
              icon: <Star className="text-brand-gold/40" size={32} />
            }
          ].map((item, i) => (
            <motion.div 
              key={item.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              className="glass p-10 md:p-14 rounded-sm relative group hover:border-brand-gold/40 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="mb-8">{item.icon}</div>
              <span className="text-5xl md:text-8xl font-serif font-bold text-brand-gold/5 absolute top-10 right-10 group-hover:text-brand-gold/10 transition-colors">
                {item.step}
              </span>
              <h3 className="text-2xl md:text-3xl font-serif font-bold mb-6 group-hover:text-brand-gold transition-colors">{item.title}</h3>
              <p className="text-white/50 font-light leading-relaxed text-sm md:text-base">{item.desc}</p>
              <div className="mt-8 w-12 h-[1px] bg-brand-gold/30 group-hover:w-full transition-all duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-[#0F0F0F] relative overflow-hidden">
      {/* Progress Indicator */}
      <motion.div 
        className="absolute top-0 left-0 right-0 h-1 bg-brand-gold origin-left z-10"
        style={{ scaleX }}
      />
      
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <span className="text-brand-gold uppercase tracking-[0.3em] text-xs mb-4 block">Testimonials</span>
            <h2 className="text-5xl md:text-6xl font-serif font-bold">Trusted By Homeowners</h2>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setActive(prev => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1))}
              className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:border-brand-gold transition-colors"
            >
              <ChevronRight className="rotate-180" />
            </button>
            <button 
              onClick={() => setActive(prev => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1))}
              className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:border-brand-gold transition-colors"
            >
              <ChevronRight />
            </button>
          </div>
        </div>

        <div className="relative h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex flex-col md:flex-row gap-12 items-center"
            >
              <div className="w-32 h-32 md:w-64 md:h-64 rounded-full overflow-hidden flex-shrink-0 border-4 border-brand-gold/20">
                <img src={TESTIMONIALS[active].image} alt={TESTIMONIALS[active].name} className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(TESTIMONIALS[active].rating)].map((_, i) => (
                    <Star key={i} size={20} className="text-brand-gold" fill="currentColor" />
                  ))}
                </div>
                <p className="text-2xl md:text-4xl font-serif italic mb-8 leading-relaxed text-white/90">
                  "{TESTIMONIALS[active].content}"
                </p>
                <div>
                  <h4 className="text-xl font-bold text-brand-gold">{TESTIMONIALS[active].name}</h4>
                  <p className="text-white/40 uppercase tracking-widest text-xs">{TESTIMONIALS[active].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center md:justify-start gap-3 mt-12">
          {TESTIMONIALS.map((_, index) => (
            <button
              key={index}
              onClick={() => setActive(index)}
              className={`h-1.5 transition-all duration-500 rounded-full ${
                active === index ? 'w-12 bg-brand-gold' : 'w-3 bg-white/10 hover:bg-white/30'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Showroom = () => {
  return (
    <section id="showroom" className="py-32 px-6 bg-brand-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 rounded-sm overflow-hidden glass">
          <div className="group relative h-[600px] w-full grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden border-r border-white/10 hover:border-white/30">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2815.5243067870957!2d-74.71699392400684!3d45.01477397107273!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cce42d79f0b87a3%3A0x254e3b6720d38a59!2s365%20Eleventh%20St%20E%2C%20Cornwall%2C%20ON%20K6H%202Y8%2C%20Canada!5e0!3m2!1sen!2sus!4v1709852400000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              className="transition-transform duration-700 group-hover:scale-110"
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <div className="p-12 md:p-20 flex flex-col justify-center">
            <span className="text-brand-gold uppercase tracking-[0.3em] text-xs mb-4 block">Visit Us</span>
            <h2 className="text-5xl font-serif font-bold mb-8">Cornwall Warehouse Outlet</h2>
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-brand-gold" size={20} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Address</h4>
                  <p className="text-white/50">365 Eleventh St E, Cornwall, ON K6H 2Y8</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-brand-gold" size={20} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Phone</h4>
                  <p className="text-white/50">+1 (343) 585-9884</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button 
                onClick={() => window.open('tel:+13435859884', '_self')}
                className="flex items-center justify-center gap-3 py-4 bg-brand-gold text-brand-black font-bold uppercase tracking-widest text-xs rounded-sm hover:bg-white transition-colors"
              >
                <Phone size={16} /> Call Now
              </button>
              <button 
                onClick={() => window.open('https://wa.me/13435859884', '_blank')}
                className="flex items-center justify-center gap-3 py-4 border border-white/20 text-white font-bold uppercase tracking-widest text-xs rounded-sm hover:bg-white hover:text-brand-black transition-colors"
              >
                <MessageCircle size={16} /> WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  return (
    <section className="relative py-40 px-6 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-brand-black/80 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2070&auto=format&fit=crop" 
          alt="Modern Furniture" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative z-20 max-w-4xl mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-serif font-bold mb-8 leading-tight"
        >
          Ready To Elevate Your Space?
        </motion.h2>
        <p className="text-xl mb-12 font-medium opacity-80 max-w-2xl mx-auto">Join thousands of happy customers in Cornwall who paid 40% less for premium luxury.</p>
        
        {/* Trusted By Section */}
        <div className="flex flex-col items-center gap-4 mb-12">
          <div className="flex -space-x-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <img
                key={i}
                src={`https://i.pravatar.cc/150?u=${i + 20}`}
                alt="Happy Customer"
                className="w-10 h-10 rounded-full border-2 border-brand-black object-cover"
                referrerPolicy="no-referrer"
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="flex text-brand-gold">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
            </div>
            <span className="text-sm font-medium text-white/60 tracking-wide uppercase">
              Trusted by 2,000+ Homeowners
            </span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <button 
            onClick={() => window.open('https://www.google.com/maps/dir/?api=1&destination=365+Eleventh+St+E+Cornwall+ON+K6H+2Y8', '_blank')}
            className="group relative px-16 py-6 bg-brand-gold text-brand-black font-bold uppercase tracking-[0.2em] text-sm rounded-sm overflow-hidden transition-all duration-300 hover:px-20 gold-glow"
          >
            <span className="relative z-10 flex items-center gap-4">
              Get Directions <ArrowUpRight size={20} />
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#050505] pt-32 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-24">
          <div className="lg:col-span-1">
            <Logo className="mb-8 scale-90 origin-left" />
            <p className="text-white/40 leading-relaxed mb-8">
              Premium furniture sourced directly from manufacturers. We believe luxury should be accessible, which is why we've eliminated the middleman to save you 40% on every piece.
            </p>
            <div className="flex gap-4">
              {['Instagram', 'Facebook', 'Pinterest'].map(social => (
                <a key={social} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-brand-gold hover:text-brand-gold transition-all">
                  <span className="sr-only">{social}</span>
                  <div className="w-1.5 h-1.5 bg-current rounded-full" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-8">Collections</h4>
            <ul className="space-y-4 text-white/40">
              <li><a href="#categories" className="hover:text-brand-gold transition-colors">Bedroom</a></li>
              <li><a href="#categories" className="hover:text-brand-gold transition-colors">Living Room</a></li>
              <li><a href="#categories" className="hover:text-brand-gold transition-colors">Mattresses</a></li>
              <li><a href="#categories" className="hover:text-brand-gold transition-colors">New Arrivals</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-8">Visit Us</h4>
            <div className="space-y-6 text-white/40 text-sm">
              <div className="flex items-start gap-4">
                <MapPin size={18} className="text-brand-gold shrink-0" />
                <p>365 Eleventh St E,<br />Cornwall, ON K6H 2Y8</p>
              </div>
              <div className="flex items-center gap-4">
                <Phone size={18} className="text-brand-gold shrink-0" />
                <p>+1 (343) 585-9884</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-8">Company</h4>
            <ul className="space-y-4 text-white/40">
              <li><a href="#catalogue" className="hover:text-brand-gold transition-colors">About Us</a></li>
              <li><a href="#how-it-works" className="hover:text-brand-gold transition-colors">How It Works</a></li>
              <li><a href="#showroom" className="hover:text-brand-gold transition-colors">Warehouse Info</a></li>
              <li><a href="#showroom" className="hover:text-brand-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-brand-gold uppercase tracking-widest text-xs font-bold mb-8">Newsletter</h4>
            <p className="text-white/40 text-sm mb-6">Subscribe to receive updates on new arrivals and exclusive warehouse events.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-white/5 border border-white/10 rounded-sm py-4 px-6 focus:outline-none focus:border-brand-gold transition-colors"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-brand-gold">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-6">
          <p className="text-white/20 text-xs uppercase tracking-widest">
            © 2026 FAMIGOMART INC. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-white/20 text-xs uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-gold selection:text-brand-black">
      <Navbar />
      <main>
        <Hero />
        <section className="relative z-30 -mt-10">
          <TrustBar />
        </section>
        <Categories />
        <AIDesignStudio />
        <HowItWorks />
        <Testimonials />
        <Showroom />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
