'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navItems = [
  { label: 'Accueil', href: '#' },
  { label: 'Formation', href: '#formation' },
  { label: 'Expériences', href: '#experience' },
  { label: 'Compétences', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setIsOpen(false);
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-900/95 backdrop-blur-sm border-b border-emerald-500/20'
          : 'bg-transparent'
      }`}
    >
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-0 left-10 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-0 right-10 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Grid pattern background */}
      <div
        className="absolute inset-0 opacity-10 -z-10"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: '20px 20px'
        }}
      ></div>

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => scrollToSection('#')}
            className="group text-2xl font-bold bg-linear-to-r from-white via-emerald-200 to-cyan-200 bg-clip-text text-transparent animate-gradient hover:opacity-80 transition-all duration-300"
          >
            Alilou Ghizlan
            <div className="h-0.5 bg-linear-to-r from-emerald-400 to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
          </button>

          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="group relative px-4 py-2 text-slate-300 hover:text-white transition-all duration-300"
              >
                <span className="relative z-10">{item.label}</span>
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-linear-to-r from-emerald-400 to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                <div className="absolute inset-0 bg-white/5 rounded-lg scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300"></div>
              </button>
            ))}
            
            
          </div>

     
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden group relative overflow-hidden bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/40 backdrop-blur-sm transition-all duration-300"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
            <div className="absolute inset-0 bg-linear-to-r from-emerald-500/20 to-cyan-500/20 translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-slate-900/95 backdrop-blur-sm border-t border-emerald-500/20">
          <div className="container mx-auto px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="group w-full text-left px-4 py-3 text-slate-300 hover:text-white rounded-lg bg-white/5 hover:bg-white/10 border border-transparent hover:border-emerald-500/20 transition-all duration-300 backdrop-blur-sm"
              >
                <span className="relative z-10">{item.label}</span>
                <div className="absolute inset-0 bg-linear-to-r from-emerald-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 rounded-lg transition-opacity duration-300"></div>
              </button>
            ))}
            
         
            <div className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-linear-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span className="text-sm font-medium text-emerald-400">Disponible pour de nouveaux projets</span>
            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes gradient {
            0%, 100% {
              background-size: 200% 200%;
              background-position: left center;
            }
            50% {
              background-size: 200% 200%;
              background-position: right center;
            }
          }
          .animate-gradient {
            animation: gradient 8s ease infinite;
          }
        `
      }} />
    </nav>
  );
}