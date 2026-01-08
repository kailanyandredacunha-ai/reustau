
import React, { useState } from 'react';
import { User } from '../types';

interface SettingsViewProps {
  user: User;
  onUpdateUser: (user: User) => void;
  onLogout: () => void;
}

type SettingsSection = 'main' | 'privacy' | 'account' | 'notifications' | 'security';

const SettingsView: React.FC<SettingsViewProps> = ({ user, onUpdateUser, onLogout }) => {
  const [activeSection, setActiveSection] = useState<SettingsSection>('main');

  const togglePrivacy = (key: keyof User['privacySettings']) => {
    const updatedUser = {
      ...user,
      privacySettings: {
        ...user.privacySettings,
        [key]: !user.privacySettings[key]
      }
    };
    onUpdateUser(updatedUser);
  };

  const renderToggle = (label: string, value: boolean, onToggle: () => void) => (
    <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
      <span className="text-xs font-bold uppercase tracking-widest text-slate-300">{label}</span>
      <button 
        onClick={onToggle}
        className={`w-12 h-6 rounded-full transition-all relative ${value ? 'bg-pink-600 shadow-[0_0_10px_rgba(236,72,153,0.5)]' : 'bg-slate-800'}`}
      >
        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${value ? 'right-1' : 'left-1'}`}></div>
      </button>
    </div>
  );

  const renderSectionHeader = (title: string) => (
    <div className="flex items-center gap-4 mb-8">
      <button 
        onClick={() => setActiveSection('main')}
        className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all"
      >
        <i className="fas fa-chevron-left text-xs"></i>
      </button>
      <h2 className="text-2xl font-black uppercase tracking-tighter">{title}</h2>
    </div>
  );

  if (activeSection === 'privacy') {
    return (
      <div className="max-w-2xl mx-auto py-10 animate-fadeIn">
        {renderSectionHeader('Privacidade')}
        <div className="space-y-4">
          {renderToggle('Mostrar Email', user.privacySettings.showEmail, () => togglePrivacy('showEmail'))}
          {renderToggle('Mostrar Localização', user.privacySettings.showLocation, () => togglePrivacy('showLocation'))}
          {renderToggle('Mostrar Estatísticas', user.privacySettings.showStats, () => togglePrivacy('showStats'))}
          {renderToggle('Permitir Mensagens', user.privacySettings.allowMessages, () => togglePrivacy('allowMessages'))}
          
          <div className="p-6 bg-indigo-600/10 border border-indigo-500/20 rounded-3xl mt-8">
            <div className="flex gap-4">
              <i className="fas fa-info-circle text-indigo-400 mt-1"></i>
              <p className="text-[10px] leading-relaxed text-indigo-200 font-medium uppercase tracking-wider">
                As tuas definições de privacidade controlam como outros artistas e fãs interagem contigo na GMC Universal.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeSection === 'account') {
    return (
      <div className="max-w-2xl mx-auto py-10 animate-fadeIn">
        {renderSectionHeader('Conta e Perfil')}
        <div className="space-y-6">
          <div className="bg-white/5 p-6 rounded-[32px] border border-white/10">
             <div className="mb-6">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 ml-1">Email Registado</label>
                <input 
                  type="text" 
                  disabled
                  value={user.email}
                  className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-sm text-slate-500 cursor-not-allowed"
                />
             </div>
             <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 ml-1">Localização</label>
                <input 
                  type="text" 
                  value={user.location}
                  onChange={(e) => onUpdateUser({ ...user, location: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:border-pink-500 outline-none transition-all"
                  placeholder="Cidade, País"
                />
             </div>
          </div>
          <p className="text-[9px] text-center text-slate-600 font-black uppercase tracking-widest px-10">Para alterar o teu email principal, por favor contacta o suporte GMC Universal em Luanda.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-10 space-y-8 animate-fadeIn">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h2 className="text-4xl font-black tracking-tighter uppercase mb-1">Definições</h2>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Gere a tua experiência</p>
        </div>
        <button 
          onClick={onLogout}
          className="bg-red-500/10 text-red-500 border border-red-500/20 px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all"
        >
          Sair da Conta
        </button>
      </div>

      <div className="space-y-6">
        {[
          { id: 'account', title: "Perfil e Conta", desc: "Localização, nome e preferências de conta", icon: "fa-user" },
          { id: 'security', title: "Segurança", desc: "Palavra-passe e autenticação", icon: "fa-shield-alt" },
          { id: 'notifications', title: "Notificações", desc: "Gere os alertas de novos conteúdos", icon: "fa-bell" },
          { id: 'privacy', title: "Privacidade", desc: "Controla a tua visibilidade global", icon: "fa-lock" },
          { id: 'premium', title: "Subscrição Premium", desc: "Gere os teus pagamentos e Studio Pro", icon: "fa-crown" },
        ].map((item, idx) => (
          <div 
            key={idx} 
            onClick={() => setActiveSection(item.id as SettingsSection)}
            className="bg-white/5 border border-white/10 p-6 rounded-[32px] flex items-center gap-6 cursor-pointer hover:bg-white/10 transition-all group"
          >
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-pink-600 transition-all">
              <i className={`fas ${item.icon} text-slate-400 group-hover:text-white`}></i>
            </div>
            <div className="flex-1">
              <h3 className="text-base font-black uppercase tracking-tight">{item.title}</h3>
              <p className="text-xs text-slate-500 font-medium">{item.desc}</p>
            </div>
            <i className="fas fa-chevron-right text-slate-600 group-hover:translate-x-1 transition-transform"></i>
          </div>
        ))}
      </div>

      <div className="pt-10 text-center">
        <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">GMC Universal v3.4.2 — Luanda, Angola</p>
      </div>
    </div>
  );
};

export default SettingsView;
