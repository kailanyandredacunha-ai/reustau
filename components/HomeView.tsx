
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AppView } from '../types';

const HomeView: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=1600" 
            className="w-full h-full object-cover opacity-40 scale-105"
            alt="Concert background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/60 to-black"></div>
        </div>

        <div className="relative z-10 max-w-4xl">
          <span className="bg-pink-600/20 text-pink-500 text-[10px] font-black uppercase px-4 py-2 rounded-full tracking-[0.3em] border border-pink-500/30 mb-8 inline-block animate-bounce">
            O Som de Angola para o Mundo
          </span>
          <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-8">
            GMC <span className="text-pink-600">UNIVERSAL</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto font-medium leading-relaxed">
            A plataforma definitiva para música, podcasts e criação com IA. Eleve a sua arte ao nível global com as ferramentas mais avançadas de Luanda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/' + AppView.LOGIN)}
              className="bg-pink-600 text-white px-10 py-5 rounded-2xl font-black uppercase text-xs tracking-widest shadow-2xl glow-pink hover:scale-105 transition-all"
            >
              Começar Agora
            </button>
            <button className="bg-white/10 backdrop-blur-md border border-white/10 text-white px-10 py-5 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-white/20 transition-all">
              Explorar Artistas
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-[#0c001c]">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              title: "Studio Pro AI", 
              desc: "Componha letras e analise ritmos com o nosso assistente inteligente.",
              icon: "fa-wand-magic-sparkles",
              color: "from-pink-500 to-rose-600"
            },
            { 
              title: "Streaming HD", 
              desc: "Oiça os maiores hits de Angola em alta fidelidade sem interrupções.",
              icon: "fa-headphones",
              color: "from-indigo-500 to-blue-600"
            },
            { 
              title: "Podcasts Exclusivos", 
              desc: "As conversas que importam com os maiores nomes da nossa cultura.",
              icon: "fa-microphone-lines",
              color: "from-amber-500 to-orange-600"
            }
          ].map((f, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-10 rounded-[40px] hover:bg-white/10 transition-all group">
              <div className={`w-16 h-16 bg-gradient-to-br ${f.color} rounded-2xl flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 transition-transform`}>
                <i className={`fas ${f.icon} text-2xl text-white`}></i>
              </div>
              <h3 className="text-2xl font-black uppercase mb-4 tracking-tight">{f.title}</h3>
              <p className="text-slate-400 leading-relaxed font-medium">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-indigo-900 to-purple-900 rounded-[50px] p-16 border border-white/10 relative z-10 shadow-3xl">
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-6">Pronto para o próximo nível?</h2>
          <p className="text-slate-200 mb-10 text-lg opacity-80">Junte-se a milhares de artistas e fãs na maior comunidade musical de Angola.</p>
          <button 
            onClick={() => navigate('/' + AppView.LOGIN)}
            className="bg-white text-indigo-900 px-12 py-5 rounded-2xl font-black uppercase text-xs tracking-[0.2em] shadow-xl hover:scale-105 transition-all"
          >
            Criar Conta Grátis
          </button>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-pink-600/10 blur-[120px] rounded-full pointer-events-none"></div>
      </section>
    </div>
  );
};

export default HomeView;
