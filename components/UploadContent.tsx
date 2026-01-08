
import React, { useState } from 'react';

const UploadContent: React.FC = () => {
  const [dragActive, setDragActive] = useState(false);

  return (
    <div className="max-w-2xl mx-auto py-10">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-black tracking-tighter uppercase mb-2">Partilhar Arte</h2>
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-pink-500">Lança o teu ritmo para o universo</p>
      </div>

      <div className="space-y-8">
        <div 
          className={`border-2 border-dashed rounded-[40px] p-16 text-center transition-all cursor-pointer ${
            dragActive ? 'border-pink-500 bg-pink-500/5' : 'border-white/10 bg-white/5 hover:border-pink-500/50'
          }`}
          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => { e.preventDefault(); setDragActive(false); }}
        >
          <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-cloud-upload-alt text-2xl text-pink-500"></i>
          </div>
          <h3 className="text-xl font-black uppercase mb-2">Carregar Ficheiros</h3>
          <p className="text-xs text-slate-500 font-medium mb-8">MP3, WAV, JPG, MP4 até 500MB</p>
          <input type="file" id="file-upload" className="hidden" />
          <label htmlFor="file-upload" className="bg-white text-black px-10 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest cursor-pointer hover:scale-105 transition-transform inline-block">
            Selecionar do Dispositivo
          </label>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 space-y-6">
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 ml-1">Título da Obra</label>
            <input 
              type="text" 
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-pink-500 transition-all"
              placeholder="Ex: Noite de Luanda"
            />
          </div>
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 ml-1">Descrição</label>
            <textarea 
              rows={4}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-pink-500 transition-all resize-none"
              placeholder="Conta a história por trás desta criação..."
            ></textarea>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 ml-1">Gênero</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-pink-500 transition-all appearance-none">
                <option>Kuduro</option>
                <option>Semba</option>
                <option>Kizomba</option>
                <option>Rap/Hip-Hop</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 ml-1">Privacidade</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-pink-500 transition-all appearance-none">
                <option>Público</option>
                <option>Apenas Seguidores</option>
                <option>Privado</option>
              </select>
            </div>
          </div>
          <button className="w-full bg-pink-600 py-4 rounded-2xl text-white font-black uppercase tracking-[0.2em] text-[10px] shadow-xl glow-pink hover:bg-pink-700 transition-all">
            Publicar no Feed Universal
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadContent;
