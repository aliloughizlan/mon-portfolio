import { Mail, Phone, MapPin, Linkedin, Github, Sparkles, Send } from 'lucide-react';

const contactInfo = [
  {
    icon: Phone,
    label: "Téléphone",
    value: "+212-700957153",
    href: "tel:+212-700957153",
  },
  {
    icon: Mail,
    label: "Email",
    value: "aliloughizlan626@gmail.com",
    href: "mailto:aliloughizlan626@gmail.com",
  },
  {
    icon: MapPin,
    label: "Localisation",
    value: "Al Hoceima, Maroc",
    href: null,
  },
];

const socialLinks = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ghizlan-alilou-9a6996269",
  },
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/aliloughizlan",
  },
];

export default function Contact() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 py-20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      ></div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-br from-cyan-500/10 to-emerald-500/10 border border-cyan-500/20 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-medium text-cyan-400">Travaillons Ensemble</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-4">
              <span className="bg-linear-to-br from-white via-cyan-200 to-emerald-200 bg-clip-text text-transparent">
                Contactez-Moi
              </span>
            </h2>
            <p className="text-xl text-slate-300 mt-6 leading-relaxed">
              Je suis toujours ouverte aux nouvelles opportunités et collaborations. N'hésitez pas à me contacter !
            </p>
          </div>

          <div className="group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20 p-8 md:p-12 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <div className="absolute inset-0 bg-linear-to-br from-cyan-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            <div className="relative">
              <div className="space-y-4 mb-8">
                {contactInfo.map((contact, index) => {
                  const Icon = contact.icon;
                  return (
                    <div
                      key={index}
                      className="group/item flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-400/50 hover:bg-white/10 transition-all duration-300 animate-fade-in-up"
                      style={{ animationDelay: `${300 + index * 100}ms` }}
                    >
                      <div className="w-14 h-14 rounded-xl bg-linear-to-br from-cyan-500 to-emerald-500 flex items-center justify-center shrink-0 shadow-lg shadow-cyan-500/25 group-hover/item:scale-110 group-hover/item:rotate-3 transition-transform duration-300">
                        <Icon className="text-white" size={24} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-400 group-hover/item:text-slate-300 transition-colors">{contact.label}</p>
                        {contact.href ? (
                          <a
                            href={contact.href}
                            className="text-white font-semibold hover:text-cyan-400 transition-colors duration-300 break-all"
                          >
                            {contact.value}
                          </a>
                        ) : (
                          <p className="text-white font-semibold group-hover/item:text-emerald-400 transition-colors duration-300">{contact.value}</p>
                        )}
                      </div>
                      {contact.href && (
                        <Send className="w-5 h-5 text-cyan-400 opacity-0 group-hover/item:opacity-100 transition-all duration-300 transform translate-x-0 group-hover/item:translate-x-1" />
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="h-px bg-linear-to-br from-transparent via-cyan-500/30 to-transparent mb-8"></div>

              <div className="flex flex-wrap justify-center gap-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/social relative overflow-hidden flex items-center gap-2 px-6 py-3 rounded-xl bg-linear-to-br from-cyan-500/10 to-emerald-500/10 border border-cyan-400/30 text-slate-300 hover:text-white hover:border-cyan-400/50 hover:bg-linear-to-br hover:from-cyan-500/20 hover:to-emerald-500/20 transition-all duration-300 hover:scale-105 animate-fade-in-up"
                      style={{ animationDelay: `${600 + index * 100}ms` }}
                    >
                      <Icon className="w-5 h-5 group-hover/social:rotate-12 transition-transform duration-300" />
                      <span className="font-semibold">{social.label}</span>
                      <div className="absolute inset-0 bg-linear-to-br from-cyan-500/20 to-emerald-500/20 translate-x-full group-hover/social:translate-x-0 transition-transform duration-300 -z-10"></div>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-br from-transparent via-cyan-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>

          <div className="mt-12 text-center animate-fade-in-up" style={{ animationDelay: '800ms' }}>
            <p className="text-slate-400 text-sm">
              Réponse rapide garantie dans les 24 heures
            </p>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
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

          .animate-fade-in-up {
            animation: fade-in-up 1s ease-out;
            animation-fill-mode: both;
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
