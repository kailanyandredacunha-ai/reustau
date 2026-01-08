
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10 px-6">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-700 rounded-xl flex items-center justify-center shadow-lg glow-pink">
              <i className="fas fa-play text-xs text-white"></i>
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tighter leading-none uppercase">GMC <span className="text-pink-500">UNIVERSAL</span></h1>
              <p className="text-[7px] font-bold text-slate-500 tracking-[0.3em] uppercase">Global Music Channel</p>
            </div>
          </div>
          <p className="text-slate-500 text-xs leading-relaxed font-medium">
            A principal plataforma de entretenimento e tecnologia musical de Angola. Elevando a nossa cultura para todas as galáxias.
          </p>
        </div>

        <div>
          <h4 className="text-[10px] font-black uppercase tracking-widest text-white mb-8">Plataforma</h4>
          <ul className="space-y-4 text-xs font-bold text-slate-500 uppercase tracking-widest">
            <li className="hover:text-pink-500 cursor-pointer transition-colors">Novidades</li>
            <li className="hover:text-pink-500 cursor-pointer transition-colors">Charts Angola</li>
            <li className="hover:text-pink-500 cursor-pointer transition-colors">Studio Pro AI</li>
            <li className="hover:text-pink-500 cursor-pointer transition-colors">Podcasts</li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] font-black uppercase tracking-widest text-white mb-8">Empresa</h4>
          <ul className="space-y-4 text-xs font-bold text-slate-500 uppercase tracking-widest">
            <li className="hover:text-pink-500 cursor-pointer transition-colors">Sobre Nós</li>
            <li className="hover:text-pink-500 cursor-pointer transition-colors">Carreiras</li>
            <li className="hover:text-pink-500 cursor-pointer transition-colors">Privacidade</li>
            <li className="hover:text-pink-500 cursor-pointer transition-colors">Termos de Uso</li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] font-black uppercase tracking-widest text-white mb-8">Social</h4>
          <div className="flex gap-4">
            {['instagram', 'facebook', 'youtube', 'tiktok'].map(s => (
              <button key={s} className="w-10 h-10 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
                <i className={`fab fa-${s} text-sm`}></i>
              </button>
            ))}
          </div>
          <div className="mt-8">
            <p className="text-[9px] font-black uppercase tracking-widest text-slate-600">Luanda, Angola</p>
            <p className="text-[9px] font-bold text-slate-600 mt-1 uppercase">#1 Global Music Channel</p>
          </div>
        </div>
      </div>
      
      <div className="max-w-[1600px] mx-auto pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">© 2025 GMC UNIVERSAL. TODOS OS DIREITOS RESERVADOS.</p>
        <div className="flex gap-8">
          <span className="text-[9px] font-bold text-slate-600 uppercase cursor-pointer hover:text-slate-400">Segurança</span>
          <span className="text-[9px] font-bold text-slate-600 uppercase cursor-pointer hover:text-slate-400">Suporte</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
