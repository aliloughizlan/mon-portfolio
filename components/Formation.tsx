'use client';

import { GraduationCap, Award, Calendar } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  icon_name: string;
}

export default function Formation() {
  const [educationData, setEducationData] = useState<Education[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchEducation() {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('education')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          throw error;
        }

        setEducationData(data || []);
      } catch (err) {
        console.error('Error fetching education data:', err);
        setError('Erreur lors du chargement des formations');
      } finally {
        setLoading(false);
      }
    }

    fetchEducation();
  }, []);

  // Fonction pour mapper les noms d'icônes aux composants
  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap':
        return GraduationCap;
      case 'Award':
        return Award;
      case 'Calendar':
        return Calendar;
      default:
        return GraduationCap;
    }
  };

  if (loading) {
    return (
      <section id="formation" className="relative py-32 overflow-hidden bg-linear-to-b from-slate-900 via-slate-800 to-slate-900">
        <div className="container relative z-10 mx-auto px-4">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 backdrop-blur-sm mb-6">
              <span className="text-sm font-medium text-emerald-400">Chargement des formations...</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="formation" className="relative py-32 overflow-hidden bg-linear-to-b from-slate-900 via-slate-800 to-slate-900">
        <div className="container relative z-10 mx-auto px-4">
          <div className="text-center">
            <div className="text-red-400">{error}</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="formation" className="relative py-32 overflow-hidden bg-linear-to-b from-slate-900 via-slate-800 to-slate-900">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.1) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      ></div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-5xl md:text-6xl font-bold mb-4">
              <span className="bg-linear-to-b from-emerald-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent animate-gradient">
                Formation
              </span>
            </h2>
            <div className="w-24 h-1 bg-linear-to-b from-emerald-500 to-cyan-500 mx-auto mb-6"></div>
            <p className="text-slate-300 text-lg">Parcours académique et expertise développée</p>
          </div>

          <div className="space-y-6">
            {educationData.map((edu, index) => {
              const IconComponent = getIconComponent(edu.icon_name);
              return (
                <div
                  key={edu.id}
                  className="group animate-fade-in-up"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className="relative p-6 rounded-xl border border-white/10 bg-white/3 backdrop-blur-xl hover:bg-white/8 transition-all duration-500 hover:border-emerald-500/50 overflow-hidden">
                    <div className="absolute inset-0 bg-linear-to-b from-emerald-500/0 via-cyan-500/0 to-emerald-500/0 group-hover:from-emerald-500/10 group-hover:via-cyan-500/10 group-hover:to-emerald-500/10 transition-all duration-500"></div>

                    <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start">
                      <div className="shrink-0 mt-1">
                        <div className="relative w-14 h-14 rounded-full bg-linear-to-b from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/50 group-hover:shadow-emerald-500/75 transition-all duration-300 group-hover:scale-110">
                          <IconComponent className="text-white" size={24} />
                          <div className="absolute inset-0 rounded-full bg-linear-to-b from-emerald-400/20 to-cyan-400/20 animate-pulse"></div>
                        </div>
                      </div>

                      <div className="flex-1">
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors duration-300">
                          {edu.degree}
                        </h3>
                        <p className="text-slate-400 mb-3 text-base leading-relaxed group-hover:text-slate-300 transition-colors duration-300">
                          {edu.institution}
                        </p>
                        <div className="flex items-center gap-2 text-slate-500 group-hover:text-emerald-400 transition-colors duration-300">
                          <Calendar size={16} />
                          <span className="text-sm font-medium">{edu.period}</span>
                        </div>
                      </div>

                      <div className="hidden md:block w-1 h-24 bg-linear-to-b from-emerald-500/50 to-transparent rounded-full group-hover:from-emerald-400 transition-all duration-300"></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-b from-transparent via-emerald-500/50 to-transparent"></div>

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

          .animate-fade-in-up {
            animation: fade-in-up 1s ease-out forwards;
            opacity: 0;
          }

          .animate-gradient {
            animation: gradient 8s ease infinite;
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