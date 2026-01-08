
import React from 'react';

const MusicNewsSidebar: React.FC = () => {
  const news = [
    { title: "Anselmo Ralph anuncia tour mundial 'Sempre Angola'", category: "Geral", time: "2h atrás" },
    { title: "Kuduro é declarado património cultural imaterial", category: "Cultura", time: "5h atrás" },
    { title: "Gerilson Insrael atinge 100M no GMC Universal", category: "Charts", time: "8h atrás" },
    { title: "Novos talentos de Luanda dominam o Studio Pro", category: "Community", time: "12h atrás" }
  ];

  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 h-full flex flex-col gap-6">
      <div>
        <h3 className="text-[10px] font-black uppercase tracking-widest text-pink-500 mb-4">Tendências de Angola</h3>
        <div className="flex flex-col gap-5">
          {news.map((item, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider">{item.category}</span>
                <span className="text-[8px] text-slate-600">{item.time}</span>
              </div>
              <h4 className="text-xs font-bold leading-tight group-hover:text-pink-400 transition-colors">{item.title}</h4>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto">
        <div className="bg-gradient-to-br from-indigo-600 to-purple-800 rounded-2xl p-4 relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-sm font-black uppercase leading-tight mb-2">GMC Premium</h3>
            <p className="text-[9px] text-white/70 leading-relaxed mb-4">Acesso ilimitado ao Studio Pro e downloads em alta fidelidade.</p>
            <button className="w-full bg-white text-indigo-900 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-slate-100 transition-all">
              Atualizar Agora
            </button>
          </div>
          <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
        </div>
      </div>
    </div>
  );
};

export default MusicNewsSidebar;
