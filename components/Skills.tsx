'use client';
import { Code, Database, Wrench, Languages, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

interface TechnicalSkill {
  id: string;
  category: string;
  icon_name: string;
  skills: string[];
}

interface SoftSkill {
  id: string;
  skill: string;
}

interface Language {
  id: string;
  lang: string;
  level: string;
}

export default function Skills() {
  const [technicalSkills, setTechnicalSkills] = useState<TechnicalSkill[]>([]);
  const [softSkills, setSoftSkills] = useState<SoftSkill[]>([]);
  const [languages, setLanguages] = useState<Language[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSkills() {
      try {
        setLoading(true);

        // Récupérer les compétences techniques
        const { data: technicalData, error: technicalError } = await supabase
          .from('technical_skills')
          .select('*')
          .order('created_at', { ascending: true });

        // Récupérer les compétences transversales
        const { data: softData, error: softError } = await supabase
          .from('soft_skills')
          .select('*')
          .order('created_at', { ascending: true });

        // Récupérer les langues
        const { data: languagesData, error: languagesError } = await supabase
          .from('languages')
          .select('*')
          .order('created_at', { ascending: true });

        if (technicalError || softError || languagesError) {
          throw technicalError || softError || languagesError;
        }

        setTechnicalSkills(technicalData || []);
        setSoftSkills(softData || []);
        setLanguages(languagesData || []);
      } catch (err) {
        console.error('Error fetching skills:', err);
        setError('Erreur lors du chargement des compétences');
      } finally {
        setLoading(false);
      }
    }

    fetchSkills();
  }, []);

  // Fonction pour mapper les noms d'icônes aux composants
  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Code':
        return Code;
      case 'Database':
        return Database;
      case 'Wrench':
        return Wrench;
      case 'Languages':
        return Languages;
      default:
        return Code;
    }
  };

  if (loading) {
    return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-r from-slate-900 via-slate-800 to-slate-900 py-20">
        <div className="container relative z-10 mx-auto px-4">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 backdrop-blur-sm mb-6">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span className="text-sm font-medium text-emerald-400">Chargement des compétences...</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-r from-slate-900 via-slate-800 to-slate-900 py-20">
        <div className="container relative z-10 mx-auto px-4">
          <div className="text-center">
            <div className="text-red-400">{error}</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-r from-slate-900 via-slate-800 to-slate-900 py-20">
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

      <div className="container relative z-10 mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span className="text-sm font-medium text-emerald-400">Mes Compétences</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-4">
              <span className="bg-linear-to-r from-white via-emerald-200 to-cyan-200 bg-clip-text text-transparent">
                Compétences Techniques
              </span>
            </h2>
            <div className="w-24 h-1 bg-linear-to-r from-emerald-400 to-cyan-400 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {technicalSkills.map((skillGroup, index) => {
              const Icon = getIconComponent(skillGroup.icon_name);
              return (
                <div
                  key={skillGroup.id}
                  className="group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-emerald-400/50 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/20 p-6 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="absolute inset-0 bg-linear-to-r from-emerald-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <div className="relative">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-linear-to-r from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/25 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                        <Icon className="text-white" size={24} />
                      </div>
                      <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors duration-300">
                        {skillGroup.category}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {skillGroup.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-3 py-1.5 bg-linear-to-r from-emerald-500/10 to-cyan-500/10 text-slate-300 rounded-lg text-sm font-medium border border-emerald-400/20 hover:border-emerald-400/50 hover:bg-linear-to-r hover:from-emerald-500/20 hover:to-cyan-500/20 hover:text-emerald-400 transition-all duration-300 hover:scale-105"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-emerald-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              );
            })}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20 p-6 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
              <div className="absolute inset-0 bg-linear-to-r from-cyan-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-linear-to-r from-cyan-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-cyan-500/25 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    <Wrench className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                    Compétences Transversales
                  </h3>
                </div>

                <ul className="space-y-2.5">
                  {softSkills.map((skill, index) => (
                    <li key={skill.id} className="flex items-center gap-3 text-slate-300 group/item">
                      <span className="w-2 h-2 bg-linear-to-r from-emerald-400 to-cyan-400 rounded-full group-hover/item:scale-150 transition-transform duration-300"></span>
                      <span className="group-hover/item:text-white transition-colors duration-300">{skill.skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-cyan-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-emerald-400/50 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/20 p-6 animate-fade-in-up" style={{ animationDelay: '600ms' }}>
              <div className="absolute inset-0 bg-linear-to-r from-emerald-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-linear-to-r from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/25 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    <Languages className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors duration-300">
                    Langues
                  </h3>
                </div>

                <div className="space-y-4">
                  {languages.map((lang, index) => (
                    <div key={lang.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-300 group/lang">
                      <span className="text-slate-300 font-medium group-hover/lang:text-white transition-colors">{lang.lang}</span>
                      <span className="px-4 py-1.5 bg-linear-to-r from-emerald-500/20 to-cyan-500/20 text-slate-300 rounded-lg text-sm font-medium border border-emerald-400/30 hover:border-emerald-400/50 group-hover/lang:text-emerald-400 transition-all duration-300">
                        {lang.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-emerald-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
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