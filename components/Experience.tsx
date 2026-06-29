'use client';

import { Briefcase, MapPin, Calendar, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  period: string;
  tasks: string[];
  tags: string[];
}

export default function Experience() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchExperiences() {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('experiences')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          throw error;
        }

        setExperiences(data || []);
      } catch (err) {
        console.error('Error fetching experiences:', err);
        setError('Erreur lors du chargement des expériences');
      } finally {
        setLoading(false);
      }
    }

    fetchExperiences();
  }, []);

  if (loading) {
    return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 py-20">
        <div className="container relative z-10 mx-auto px-4">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-br from-cyan-500/10 to-emerald-500/10 border border-cyan-500/20 backdrop-blur-sm mb-6">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-medium text-cyan-400">Chargement des expériences...</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 py-20">
        <div className="container relative z-10 mx-auto px-4">
          <div className="text-center">
            <div className="text-red-400">{error}</div>
          </div>
        </div>
      </section>
    );
  }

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
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-br from-cyan-500/10 to-emerald-500/10 border border-cyan-500/20 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-medium text-cyan-400">Mon Parcours Professionnel</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-4">
              <span className="bg-linear-to-br from-white via-cyan-200 to-emerald-200 bg-clip-text text-transparent">
                Expériences Professionnelles
              </span>
            </h2>
            <div className="w-24 h-1 bg-linear-to-br from-cyan-400 to-emerald-400 mx-auto"></div>
          </div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className="group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20 animate-fade-in-up"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="absolute inset-0 bg-linear-to-br from-cyan-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                    <div className="flex gap-4">
                      <div className="shrink-0">
                        <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-cyan-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-cyan-500/25 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                          <Briefcase className="text-white" size={28} />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                          {exp.title}
                        </h3>
                        <div className="space-y-2 text-slate-300">
                          <p className="font-semibold text-xl text-emerald-400">{exp.company}</p>
                          <div className="flex items-center gap-2 text-sm">
                            <MapPin size={16} className="text-cyan-400" />
                            <span>{exp.location}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Calendar size={16} className="text-cyan-400" />
                            <span>{exp.period}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    {exp.tasks.map((task, taskIndex) => (
                      <div key={taskIndex} className="flex gap-3 text-slate-300 group/task">
                        <span className="text-cyan-400 font-bold mt-1 group-hover/task:scale-125 transition-transform">•</span>
                        <span className="leading-relaxed">{task}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 mt-8">
                    {exp.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-4 py-2 rounded-lg bg-linear-to-r from-cyan-500/10 to-emerald-500/10 border border-cyan-400/30 text-cyan-400 text-sm font-medium backdrop-blur-sm hover:from-cyan-500/20 hover:to-emerald-500/20 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-cyan-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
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