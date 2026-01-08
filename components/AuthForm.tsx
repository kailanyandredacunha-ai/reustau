
import React, { useState } from 'react';
import { User } from '../types';

interface AuthFormProps {
  onLogin: (user: User) => void;
}

const AuthForm: React.FC<AuthFormProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('yembe9@outlook.com');
  const [password, setPassword] = useState('********');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user: User = {
      name: 'Yembe9',
      email: email,
      role: 'admin',
      avatar: 'https://picsum.photos/seed/yembe9/200/200',
      bio: 'Fundador GMC Universal',
      followers: 125000,
      following: 150,
      location: 'Luanda, Angola',
      privacySettings: {
          showEmail: false,
          showLocation: true,
          showStats: true,
          allowMessages: true
      }
    };
    onLogin(user);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-[40px] p-10 backdrop-blur-3xl">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-700 rounded-2xl flex items-center justify-center shadow-lg glow-pink mx-auto mb-6">
            <i className="fas fa-play text-xl text-white"></i>
          </div>
          <h2 className="text-3xl font-black uppercase tracking-tighter mb-1">Bem-vindo à GMC</h2>
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Conecta-te ao ritmo global</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-pink-500 transition-all"
              placeholder="teu@email.com"
            />
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">Palavra-passe</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-pink-500 transition-all"
              placeholder="••••••••"
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-pink-600 hover:bg-pink-700 text-white font-black uppercase tracking-[0.2em] text-[10px] py-4 rounded-2xl transition-all shadow-xl glow-pink mt-4"
          >
            Entrar na Plataforma
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Ou entra com</p>
          <div className="flex justify-center gap-4 mt-4">
            <button className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
              <i className="fab fa-google text-slate-300"></i>
            </button>
            <button className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
              <i className="fab fa-apple text-slate-300"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
