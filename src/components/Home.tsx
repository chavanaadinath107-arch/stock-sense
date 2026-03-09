import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  BookOpen, 
  BrainCircuit, 
  TrendingUp, 
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import Footer from './Footer';

interface HomeProps {
  onNavigate: (tab: string) => void;
}

const SLIDES = [
  {
    id: 'learn',
    title: "Master the Language of Money",
    description: "Demystify complex financial jargon with AI-powered explanations that actually make sense.",
    icon: BookOpen,
    color: "bg-blue-500",
    image: "https://picsum.photos/seed/finance/800/400"
  },
  {
    id: 'simulator',
    title: "Risk-Free Trading Practice",
    description: "Test your strategies with $10,000 in virtual capital. Real market dynamics, zero real risk.",
    icon: TrendingUp,
    color: "bg-emerald-500",
    image: "https://picsum.photos/seed/trading/800/400"
  },
  {
    id: 'quiz',
    title: "Challenge Your Knowledge",
    description: "Take AI-generated quizzes to reinforce what you've learned and track your progress.",
    icon: BrainCircuit,
    color: "bg-purple-500",
    image: "https://picsum.photos/seed/quiz/800/400"
  }
];

export default function Home({ onNavigate }: HomeProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-[2.5rem] bg-zinc-900 text-white p-8 md:p-16">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-l from-emerald-500/50 to-transparent" />
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 C 20 0 50 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.1" />
          </svg>
        </div>

        <div className="relative z-10 max-w-2xl space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest"
          >
            <Sparkles size={14} />
            <span>AI-Powered Learning</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1]"
          >
            Invest in your <span className="text-emerald-400">Knowledge</span> first.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-lg md:text-xl leading-relaxed"
          >
            StockSense AI is your personal gateway to the financial world. Learn, practice, and master the stock market with the help of advanced AI.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <button 
              onClick={() => onNavigate('learn')}
              className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-bold transition-all flex items-center gap-2 group shadow-lg shadow-emerald-500/20"
            >
              Start Learning
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => onNavigate('simulator')}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-bold transition-all backdrop-blur-sm"
            >
              Try Simulator
            </button>
          </motion.div>
        </div>
      </section>

      {/* Feature Slider */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Explore Features</h2>
          <div className="flex gap-2">
            <button onClick={prevSlide} className="p-2 rounded-full border border-black/5 hover:bg-white transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button onClick={nextSlide} className="p-2 rounded-full border border-black/5 hover:bg-white transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="relative h-[400px] md:h-[450px] overflow-hidden rounded-[2rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ type: "spring", damping: 20, stiffness: 100 }}
              className="absolute inset-0 grid grid-cols-1 md:grid-cols-2 gap-0 bg-white"
            >
              <div className="p-8 md:p-12 flex flex-col justify-center space-y-6">
                <div className={`w-14 h-14 ${SLIDES[currentSlide].color} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
                  {React.createElement(SLIDES[currentSlide].icon, { size: 28 })}
                </div>
                <div className="space-y-3">
                  <h3 className="text-3xl font-bold leading-tight">{SLIDES[currentSlide].title}</h3>
                  <p className="text-zinc-500 text-lg leading-relaxed">{SLIDES[currentSlide].description}</p>
                </div>
                <button 
                  onClick={() => onNavigate(SLIDES[currentSlide].id)}
                  className="inline-flex items-center gap-2 text-emerald-600 font-bold hover:underline"
                >
                  Go to {SLIDES[currentSlide].id.charAt(0).toUpperCase() + SLIDES[currentSlide].id.slice(1)}
                  <ArrowRight size={18} />
                </button>
              </div>
              <div className="hidden md:block relative">
                <img 
                  src={SLIDES[currentSlide].image} 
                  alt={SLIDES[currentSlide].title}
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent" />
              </div>
            </motion.div>
          </AnimatePresence>
          
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-2 h-2 rounded-full transition-all ${idx === currentSlide ? "w-8 bg-emerald-500" : "bg-zinc-300"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Quick Stats / Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-emerald-50 p-8 rounded-[2rem] border border-emerald-100 space-y-4">
          <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-white">
            <TrendingUp size={24} />
          </div>
          <h4 className="text-xl font-bold text-emerald-900">Real-time Data</h4>
          <p className="text-emerald-700 text-sm leading-relaxed">Experience live market movements with our simulated engine that mimics real-world volatility.</p>
        </div>
        <div className="bg-blue-50 p-8 rounded-[2rem] border border-blue-100 space-y-4">
          <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-white">
            <MessageSquare size={24} />
          </div>
          <h4 className="text-xl font-bold text-blue-900">AI Assistance</h4>
          <p className="text-blue-700 text-sm leading-relaxed">Never feel lost. Our AI tutor is available 24/7 to explain any concept or answer your questions.</p>
        </div>
        <div className="bg-purple-50 p-8 rounded-[2rem] border border-purple-100 space-y-4">
          <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center text-white">
            <BrainCircuit size={24} />
          </div>
          <h4 className="text-xl font-bold text-purple-900">Gamified Learning</h4>
          <p className="text-purple-700 text-sm leading-relaxed">Learning finance doesn't have to be boring. Earn scores and track your virtual wealth growth.</p>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
