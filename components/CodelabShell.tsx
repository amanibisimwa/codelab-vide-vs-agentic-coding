"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Menu, 
  X, 
  Sparkles, 
  Sun, 
  Moon, 
  Check, 
  ChevronRight 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from 'next-themes';
import { stepsList } from '@/lib/constants';

interface CodelabShellProps {
  children: React.ReactNode;
  currentStepId: number;
}

export const CodelabShell = ({ children, currentStepId }: CodelabShellProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const handleNextStep = () => {
    const nextStep = stepsList.find(s => s.id === currentStepId + 1);
    if (nextStep) {
      router.push(`/${nextStep.slug}`);
    }
  };

  const isLastStep = currentStepId === stepsList.length;

  return (
    <div className="h-screen bg-[#0A0C10] text-[#C9D1D9] flex flex-col font-sans overflow-hidden">
      {/* Top Nav */}
      <header className="h-[64px] shrink-0 border-b border-[#30363D] flex items-center justify-between px-6 bg-[#161B22] z-50">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="lg:hidden p-1.5 rounded-[6px] border border-[#30363D] bg-[#30363D]/50 text-[#C9D1D9] hover:bg-[#30363D] transition-colors"
          >
            <Menu size={20} />
          </button>
          <Link href="/" className="flex items-center gap-3">
            <Sparkles size={20} className="text-[#58A6FF]" />
            <span className="font-bold text-[18px] text-[#fff]">Build with AI Goma 2026</span>
            <span className="bg-[#238636] text-white text-[10px] font-bold px-2 py-0.5 rounded-[12px] uppercase tracking-wide">
              LIVE
            </span>
          </Link>
        </div>
        <div className="flex items-center gap-4 hidden sm:flex">
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-1.5 rounded-[6px] border border-[#30363D] bg-[#30363D]/50 text-[#C9D1D9] hover:bg-[#30363D] transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
            </button>
          )}
          <div className="text-[11px] px-2 py-0.5 rounded-[4px] border border-[#30363D] bg-[#30363D]/50 text-[#C9D1D9]">
            Gemini 3
          </div>
        </div>
      </header>

      {/* Main Layout Grid */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-[240px_1fr_280px] overflow-hidden">
        
        {/* Left Sidebar Navigation */}
        <nav className="border-r border-[#30363D] py-6 bg-[#0A0C10] overflow-y-auto hidden lg:block">
          {stepsList.map(step => (
            <Link
              key={step.id}
              href={`/${step.slug}`}
              className={`w-full block text-left px-6 py-3 text-[13px] border-l-[3px] transition-colors ${
                 currentStepId === step.id
                  ? 'text-[#58A6FF] border-[#58A6FF] bg-[rgba(88,166,255,0.05)] font-semibold'
                  : 'text-[#8B949E] border-transparent hover:text-[#C9D1D9]'
              }`}
            >
              <span className="font-mono mr-2 opacity-50">0{step.id}</span>
              {step.title}
            </Link>
          ))}
        </nav>

        {/* Center Content Pane */}
        <section className="p-6 lg:p-10 overflow-y-auto flex flex-col items-center">
          <div className="w-full max-w-3xl flex flex-col gap-6">
            {currentStepId === 1 && (
              <div className="pb-2">
                <motion.h1 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-[28px] font-bold text-[#fff] tracking-[-0.5px] leading-tight mb-2"
                >
                  Vibe Coding vs Codage Agentique
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-[14px] text-[#8B949E] mb-4"
                >
                  De la conception dans AI Studio au développement assisté par agents dans Antigravity : prototyper et déployer une application Angular et Firebase sur Google Cloud.
                </motion.p>
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="flex flex-wrap gap-x-4 gap-y-2 text-[12px] text-[#8B949E] border-t border-[#30363D] pt-3"
                >
                  <span>Auteurs :</span>
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    <div className="flex items-center gap-1">
                      <a href="https://www.linkedin.com/in/amani-bisimwa-392ab6186/" target="_blank" rel="noreferrer" className="text-[#58A6FF] hover:underline">Amani Bisimwa</a>
                      <span className="text-[10px] opacity-70">(GDE for Firebase)</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <a href="https://www.linkedin.com/in/jos%C3%A9phine-kayembe-99a18820b/" target="_blank" rel="noreferrer" className="text-[#58A6FF] hover:underline">Joséphine Kayembe</a>
                      <span className="text-[10px] opacity-70">(WTM Kivu lead)</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
            
            <AnimatePresence mode="wait" initial={false}>
              {children}
            </AnimatePresence>
          </div>
        </section>

        {/* Right Panel */}
        <aside className="border-l border-[#30363D] bg-[#161B22] p-6 flex flex-col gap-6 overflow-y-auto hidden lg:flex">
          <div>
            <h4 className="text-[11px] uppercase font-semibold text-[#8B949E] mb-3">Ressources Utiles</h4>
            <div className="flex flex-col gap-2">
              <a href="https://aistudio.google.com/" target="_blank" rel="noreferrer" className="py-2.5 px-4 rounded-[6px] text-[13px] font-semibold text-center border border-[#30363D] text-[#fff] bg-[#21262D] hover:bg-[#30363D] transition-colors">
                Google AI Studio
              </a>
              <a href="https://antigravity.google/" target="_blank" rel="noreferrer" className="py-2.5 px-4 rounded-[6px] text-[13px] font-semibold text-center border border-[#30363D] text-[#fff] bg-[#21262D] hover:bg-[#30363D] transition-colors">
                Antigravity IDE
              </a>
              <a href="https://console.cloud.google.com/" target="_blank" rel="noreferrer" className="py-2.5 px-4 rounded-[6px] text-[13px] font-semibold text-center border border-[#30363D] text-[#fff] bg-[#21262D] hover:bg-[#30363D] transition-colors">
                Console Google Cloud
              </a>
              <a href="https://docs.github.com/en" target="_blank" rel="noreferrer" className="py-2.5 px-4 rounded-[6px] text-[13px] font-semibold text-center border border-[#30363D] text-[#fff] bg-[#21262D] hover:bg-[#30363D] transition-colors">
                GitHub Docs
              </a>
              <a href="https://colab.research.google.com/drive/1ZfEWk-eK36TU8rTsE4gqyVFSBHywKJ19" target="_blank" rel="noreferrer" className="py-2.5 px-4 rounded-[6px] text-[13px] font-semibold text-center border border-[#30363D] text-[#fff] bg-[#21262D] hover:bg-[#30363D] transition-colors">
                Guide Prompt Engineering
              </a>
            </div>
          </div>
          
          <div className="mt-auto flex flex-col gap-4">
            <div className="p-4 border border-dashed border-[#30363D] rounded-[8px] bg-[#0A0C10]">
              <h4 className="text-[12px] font-semibold mb-2 text-[#FFD33D] flex items-center gap-1.5">
                ⚠️ Note Importante
              </h4>
              <p className="text-[11px] text-[#8B949E] leading-[1.4]">
                Assurez-vous que votre projet Cloud est lié à votre clé API avant de commencer.
              </p>
            </div>
            <button 
              onClick={handleNextStep}
              disabled={isLastStep}
              className="w-full py-2.5 px-4 rounded-[6px] text-[13px] font-semibold text-center border border-[rgba(240,246,252,0.1)] text-white bg-[#238636] hover:bg-[#2ea043] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-md active:scale-[0.98]"
            >
              {isLastStep ? 'Atelier Terminé' : 'Suivant'}
            </button>
          </div>
        </aside>

      </main>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-[280px] bg-[#0A0C10] border-r border-[#30363D] z-[70] lg:hidden flex flex-col"
            >
              <div className="h-[64px] border-b border-[#30363D] flex items-center justify-between px-6 shrink-0 bg-[#161B22]">
                <span className="font-bold text-[16px] text-[#fff]">Menu</span>
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className="p-1.5 rounded-[6px] text-[#8B949E] hover:text-[#fff] transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto py-4">
                {stepsList.map(step => (
                  <Link
                    key={step.id}
                    href={`/${step.slug}`}
                    onClick={() => setIsMenuOpen(false)}
                    className={`w-full text-left px-6 py-4 text-[14px] border-l-[3px] transition-colors flex items-center gap-3 ${
                      currentStepId === step.id
                        ? 'text-[#58A6FF] border-[#58A6FF] bg-[rgba(88,166,255,0.05)] font-semibold'
                        : 'text-[#8B949E] border-transparent hover:text-[#C9D1D9]'
                    }`}
                  >
                    <span className="font-mono text-[12px] opacity-50">0{step.id}</span>
                    {step.title}
                    {currentStepId === step.id && <Check size={14} className="ml-auto" />}
                  </Link>
                ))}
              </nav>
              <div className="p-6 border-t border-[#30363D] bg-[#161B22]">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[12px] text-[#8B949E]">Thème</span>
                  {mounted && (
                    <button
                      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                      className="p-2 rounded-[6px] border border-[#30363D] bg-[#0A0C10] text-[#C9D1D9]"
                    >
                      {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
                    </button>
                  )}
                </div>
                <div className="text-[11px] text-center px-2 py-1.5 rounded-[4px] border border-[#30363D] bg-[#0A0C10] text-[#8B949E]">
                  Gemini 3.1 Pro Preview
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
