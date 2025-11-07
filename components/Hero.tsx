import { Github, Linkedin, Mail, MapPin, Phone, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      ></div>

      <div className="container relative z-10 mx-auto px-4 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-[1fr_320px] gap-12 items-center">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 backdrop-blur-sm animate-fade-in">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-medium text-emerald-400">Disponible pour de nouveaux projets</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
                <span className="bg-linear-to-r from-white via-emerald-200 to-cyan-200 bg-clip-text text-transparent animate-gradient">
                  GHIZLAN ALILOU
                </span>
              </h1>

              <p className="text-xl sm:text-2xl md:text-3xl font-semibold mb-8 animate-fade-in-up animation-delay-200">
                <span className="bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  Développeuse Full Stack
                </span>
              </p>

              <p className="text-base sm:text-lg md:text-xl text-slate-300 mb-12 leading-relaxed animate-fade-in-up animation-delay-400">
                Passionnée par la création d'applications web modernes et innovantes.
                Expertise en <span className="text-emerald-400 font-semibold">ReactJS</span>, <span className="text-cyan-400 font-semibold">NextJS</span>,
                et <span className="text-blue-400 font-semibold">Intelligence Artificielle</span>.
                Je transforme des idées en expériences numériques exceptionnelles.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 sm:gap-6 mb-12 animate-fade-in-up animation-delay-600">
                <a
                  href="tel:+212700957153"
                  className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-emerald-400 hover:border-emerald-400/50 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                >
                  <Phone size={20} className="group-hover:scale-110 transition-transform" />
                  <span className="text-sm sm:text-base">+212-700957153</span>
                </a>
                <a
                  href="mailto:aliloughizlan626@gmail.com"
                  className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                >
                  <Mail size={20} className="group-hover:scale-110 transition-transform" />
                  <span className="text-sm sm:text-base break-all">aliloughizlan626@gmail.com</span>
                </a>
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 backdrop-blur-sm">
                  <MapPin size={20} />
                  <span className="text-sm sm:text-base">Al Hoceima, Maroc</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-4 animate-fade-in-up animation-delay-800">
                <a
                  href="https://www.linkedin.com/in/ghizlan-alilou-9a6996269"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden bg-linear-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white border-0 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 hover:scale-105 px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
                >
                  <Linkedin size={20} className="group-hover:rotate-12 transition-transform" />
                  <span>LinkedIn</span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </a>
                <a
                  href="https://github.com/aliloughizlan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/40 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
                >
                  <Github size={20} className="group-hover:rotate-12 transition-transform" />
                  <span>GitHub</span>
                  <div className="absolute inset-0 bg-linear-to-r from-emerald-500/20 to-cyan-500/20 translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                </a>
              </div>
            </div>

            <div className="relative mt-8 md:mt-0 animate-fade-in-up animation-delay-400">
              <div className="relative w-full max-w-sm mx-auto aspect-3/4 rounded-3xl overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-r from-emerald-500/20 to-cyan-500/20 rounded-3xl blur-3xl"></div>

                <div className="relative w-full h-full rounded-3xl overflow-hidden border border-white/10 backdrop-blur-sm bg-linear-to-br from-white/5 to-white/5">
                  <img
                    src="/photo/me.png"
                    alt="Ghizlan Alilou"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />

                  <div className="absolute inset-0 bg-linear-to-br from-emerald-500/10 via-transparent to-cyan-500/10"></div>

                  <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
                </div>

                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl"></div>
                <div className="absolute -top-4 -right-4 w-32 h-32 bg-cyan-500/20 rounded-full blur-2xl"></div>
              </div>

              <div className="absolute inset-0 rounded-3xl bg-linear-to-r from-emerald-400/20 to-cyan-400/20 pointer-events-none animate-pulse" style={{ WebkitMaskImage: 'linear-gradient(white, transparent)' }}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-emerald-500/50 to-transparent"></div>

      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes fade-in {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }

          @keyframes fade-in-up {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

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

          .animate-fade-in {
            animation: fade-in 1s ease-out;
          }

          .animate-fade-in-up {
            animation: fade-in-up 1s ease-out;
          }

          .animate-gradient {
            animation: gradient 8s ease infinite;
          }

          .animation-delay-200 {
            animation-delay: 200ms;
          }

          .animation-delay-400 {
            animation-delay: 400ms;
          }

          .animation-delay-600 {
            animation-delay: 600ms;
          }

          .animation-delay-800 {
            animation-delay: 800ms;
          }

          .delay-500 {
            animation-delay: 0.5s;
          }

          .delay-1000 {
            animation-delay: 1s;
          }
        `
      }} />
    </section>
  );
}
