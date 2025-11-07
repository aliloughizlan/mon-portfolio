'use client';

import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2 bg-linear-to-r from-white via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
                Ghizlan Alilou
              </h3>
              <p className="text-slate-300">Développeuse Full Stack</p>
            </div>

            <div className="flex gap-4">
              <a
                href="https://github.com/aliloughizlan"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-emerald-500/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="GitHub"
              >
                <Github size={20} className="text-slate-300 hover:text-white" />
              </a>
              <a
                href="https://www.linkedin.com/in/ghizlan-alilou-9a6996269"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-linear-to-r from-emerald-500/20 to-cyan-500/20 hover:from-emerald-500/30 hover:to-cyan-500/30 flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} className="text-white" />
              </a>
              <a
                href="mailto:aliloughizlan626@gmail.com"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-cyan-500/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Email"
              >
                <Mail size={20} className="text-slate-300 hover:text-white" />
              </a>
            </div>
          </div>

          <div className="border-t border-emerald-500/20 mt-8 pt-8 text-center text-slate-300 text-sm">
            <p>&copy; {currentYear} Ghizlan Alilou. Tous droits réservés.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}