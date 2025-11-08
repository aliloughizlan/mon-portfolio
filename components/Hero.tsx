'use client';
import { Github, Linkedin, Mail, MapPin, Phone, Sparkles, Download } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

interface Profile {
  id: string;
  full_name: string;
  job_title: string;
  description: string;
  phone: string;
  email: string;
  location: string;
  linkedin_url: string;
  github_url: string;
  image_url: string;
  status: string;
  cv_url: string;
}

export default function Hero() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProfile() {
      try {
        setLoading(true);
        console.log('🔍 Début du chargement du profil depuis Supabase...');
        
        const { data, error } = await supabase
          .from('profile')
          .select('*')
          .single();

        console.log(' Réponse Supabase:', { 
          data: data ? 'Données présentes' : 'Aucune donnée',
          error: error ? error.message : 'Aucune erreur'
        });

        if (error) {
          console.error(' Erreur Supabase:', error);
          throw new Error(`Erreur Supabase: ${error.message}`);
        }

        if (!data) {
          throw new Error('Aucune donnée trouvée dans la table profile. Vérifiez que la table existe et contient des données.');
        }

        setProfile(data);
        console.log(' Profil chargé avec succès:', data.full_name);
      } catch (err) {
        console.error('Erreur lors du chargement du profil:', err);
        setError(err instanceof Error ? err.message : 'Erreur inconnue lors du chargement');
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="container relative z-10 mx-auto px-4 py-20">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 backdrop-blur-sm mb-6">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span className="text-sm font-medium text-emerald-400">Chargement du profil...</span>
            </div>
            <p className="text-slate-400 text-sm mt-2">
              Connexion à la base de données...
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (error || !profile) {
    return (
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="container relative z-10 mx-auto px-4 py-20">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-red-400 mb-4 text-lg font-semibold">
              Erreur de chargement
            </div>
            <div className="text-slate-300 mb-6">
              {error || 'Profil non trouvé'}
            </div>
            <div className="text-slate-400 text-sm bg-slate-800/50 p-4 rounded-lg">
              <p className="mb-2">💡 Pour résoudre ce problème :</p>
              <ul className="list-disc list-inside text-left space-y-1">
                <li>Vérifiez que la table "profile" existe dans Supabase</li>
                <li>Assurez-vous que la table contient des données</li>
                <li>Vérifiez les politiques RLS (Row Level Security)</li>
                <li>Ouvrez la console du navigateur pour plus de détails</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    );
  }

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
                <span className="text-sm font-medium text-emerald-400">{profile.status}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
                <span className="bg-linear-to-r from-white via-emerald-200 to-cyan-200 bg-clip-text text-transparent animate-gradient">
                  {profile.full_name}
                </span>
              </h1>

              <p className="text-xl sm:text-2xl md:text-3xl font-semibold mb-8 animate-fade-in-up animation-delay-200">
                <span className="bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  {profile.job_title}
                </span>
              </p>

              <p className="text-base sm:text-lg md:text-xl text-slate-300 mb-12 leading-relaxed animate-fade-in-up animation-delay-400">
                {profile.description}
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 sm:gap-6 mb-12 animate-fade-in-up animation-delay-600">
                <a
                  href={`tel:${profile.phone}`}
                  className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-emerald-400 hover:border-emerald-400/50 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                >
                  <Phone size={20} className="group-hover:scale-110 transition-transform" />
                  <span className="text-sm sm:text-base">{profile.phone}</span>
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                >
                  <Mail size={20} className="group-hover:scale-110 transition-transform" />
                  <span className="text-sm sm:text-base break-all">{profile.email}</span>
                </a>
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 backdrop-blur-sm">
                  <MapPin size={20} />
                  <span className="text-sm sm:text-base">{profile.location}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-4 animate-fade-in-up animation-delay-800">
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden bg-linear-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white border-0 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 hover:scale-105 px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
                >
                  <Linkedin size={20} className="group-hover:rotate-12 transition-transform" />
                  <span>LinkedIn</span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </a>
                <a
                  href={profile.github_url}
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
            
              <div className="relative w-64 h-64 mx-auto mb-6">
                <div className="absolute inset-0 bg-linear-to-r from-emerald-500/20 to-cyan-500/20 rounded-full blur-3xl"></div>
                
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/10 backdrop-blur-sm bg-linear-to-br from-white/5 to-white/5">
                  <img
                    src={profile.image_url}
                    alt={profile.full_name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                  
                  <div className="absolute inset-0 bg-linear-to-br from-emerald-500/10 via-transparent to-cyan-500/10"></div>
                </div>

                <div className="absolute -bottom-2 -left-2 w-20 h-20 bg-emerald-500/20 rounded-full blur-2xl"></div>
                <div className="absolute -top-2 -right-2 w-20 h-20 bg-cyan-500/20 rounded-full blur-2xl"></div>
                
                <div className="absolute inset-0 rounded-full bg-linear-to-r from-emerald-400/20 to-cyan-400/20 pointer-events-none animate-pulse" 
                     style={{ WebkitMaskImage: 'linear-gradient(white, transparent)' }}></div>
              </div>

              <div className="text-center">
                <a
                  href={profile.cv_url || "/photo/Ghizlan-Alilou.pdf"}
                  download
                  className="group relative overflow-hidden bg-linear-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white border-0 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 hover:scale-105 px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-3 mx-auto w-full max-w-xs text-sm"
                >
                  <Download size={18} className="group-hover:scale-110 transition-transform" />
                  <span>Télécharger mon CV</span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </a>
              
              </div>

             
              <div className="absolute -z-10 top-10 -right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl"></div>
              <div className="absolute -z-10 bottom-10 -left-10 w-40 h-40 bg-purple-500/10 rounded-full blur-2xl"></div>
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