
import React from 'react';
import { Podcast } from '../types';

const PodcastView: React.FC = () => {
  const podcasts: Podcast[] = [
    { id: 'p1', title: 'Talk Angola', host: 'Mauro Silva', cover: 'https://picsum.photos/seed/p1/400/400', episodes: 24, category: 'Sociedade' },
    { id: 'p2', title: 'Batida Perfeita', host: 'DJ Djeff', cover: 'https://picsum.photos/seed/p2/400/400', episodes: 56, category: 'Música' },
    { id: 'p3', title: 'Kuduro Business', host: 'Nagrelha Jr.', cover: 'https://picsum.photos/seed/p3/400/400', episodes: 12, category: 'Business' },
    { id: 'p4', title: 'Histórias do Semba', host: 'Bonga', cover: 'https://picsum.photos/seed/p4/400/400', episodes: 8, category: 'Cultura' },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-purple-900 to-indigo-900 rounded-[40px] p-10 flex flex-col md:flex-row items-center gap-8">
        <div className="w-48 h-48 rounded-3xl overflow-hidden shrink-0 shadow-2xl">
          <img src={podcasts[0].cover} className="w-full h-full object-cover" alt="Featured Podcast" />
        </div>
        <div>
          <span className="bg-white/10 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block">Podcast em Destaque</span>
          <h2 className="text-4xl font-black tracking-tighter mb-2">{podcasts[0].title}</h2>
          <p className="text-indigo-200 text-sm mb-6 max-w-lg font-medium">As melhores conversas sobre a realidade angolana, com convidados que estão a mudar o mundo.</p>
          <button className="bg-white text-indigo-900 px-8 py-3 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:scale-105 transition-transform">Ouvir agora</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {podcasts.map(p => (
          <div key={p.id} className="bg-white/5 border border-white/10 p-5 rounded-[32px] hover:bg-white/10 transition-all cursor-pointer group">
            <div className="relative aspect-square rounded-2xl overflow-hidden mb-4">
              <img src={p.cover} className="w-full h-full object-cover" alt={p.title} />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <i className="fas fa-play text-2xl"></i>
              </div>
            </div>
            <h3 className="text-base font-black truncate">{p.title}</h3>
            <div className="flex justify-between items-center mt-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{p.category}</span>
              <span className="text-[9px] text-pink-500 font-black">{p.episodes} EP</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PodcastView;
