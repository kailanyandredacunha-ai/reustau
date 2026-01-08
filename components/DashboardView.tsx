
import React from 'react';
import { User } from '../types';

const DashboardView: React.FC<{ user: User }> = ({ user }) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <section className="relative h-64 lg:h-80 rounded-[40px] overflow-hidden group">
        <img 
          src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=1600" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          alt="Music Hero"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        <div className="absolute bottom-8 left-8 right-8">
          <span className="bg-pink-600 text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-widest mb-3 inline-block">Destaque do Dia</span>
          <h2 className="text-3xl lg:text-5xl font-black uppercase tracking-tighter mb-2">Ritmos de Luanda</h2>
          <p className="text-slate-300 text-sm max-w-xl font-medium">Explore a nova era do Kuduro e Semba com a curadoria exclusiva da GMC Universal.</p>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: "Artistas em Ascensão", icon: "fa-rocket", color: "bg-blue-500" },
          { title: "Playlists da Semana", icon: "fa-compact-disc", color: "bg-purple-500" },
          { title: "Eventos ao Vivo", icon: "fa-broadcast-tower", color: "bg-orange-500" }
        ].map((card, i) => (
          <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-[32px] hover:bg-white/10 transition-all cursor-pointer group">
            <div className={`w-12 h-12 ${card.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              <i className={`fas ${card.icon} text-white`}></i>
            </div>
            <h3 className="text-lg font-black uppercase tracking-tight mb-1">{card.title}</h3>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Ver tudo</p>
          </div>
        ))}
      </div>

      <section>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-black uppercase tracking-tight">Top Álbuns Angola</h3>
          <button className="text-[10px] font-black uppercase tracking-widest text-pink-500">Explorar mais</button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {[1,2,3,4,5].map(i => (
            <div key={i} className="group">
              <div className="relative aspect-square rounded-3xl overflow-hidden mb-3">
                <img src={`https://picsum.photos/seed/album${i}/400/400`} className="w-full h-full object-cover" alt="Album" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center">
                    <i className="fas fa-play ml-1"></i>
                  </button>
                </div>
              </div>
              <h4 className="text-sm font-bold truncate">Álbum de Sucesso #{i}</h4>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Artista Global</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default DashboardView;
