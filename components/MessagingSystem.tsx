
import React, { useState } from 'react';
import { Message } from '../types';

const MessagingSystem: React.FC = () => {
  const [activeChat, setActiveChat] = useState(0);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'Gerilson Insrael', text: 'Boa tarde! Viste o novo beat que te mandei?', timestamp: '14:20', isMe: false },
    { id: '2', sender: 'Me', text: 'Ainda não, vou ouvir agora no Studio Pro!', timestamp: '14:25', isMe: true },
    { id: '3', sender: 'Gerilson Insrael', text: 'Top. Acho que a vibe de Luanda tá mesmo lá.', timestamp: '14:26', isMe: false },
  ]);

  const chats = [
    { name: 'Gerilson Insrael', last: 'Top. Acho que a vibe...', time: '2m', avatar: 'https://picsum.photos/seed/gerilson/100/100', online: true },
    { name: 'Anselmo Ralph', last: 'Obrigado pelo convite!', time: '1h', avatar: 'https://picsum.photos/seed/anselmo/100/100', online: false },
    { name: 'GMC Global News', last: 'Novo álbum disponível...', time: '5h', avatar: 'https://picsum.photos/seed/gmc/100/100', online: true },
    { name: 'Yola Semedo', last: 'Enviou uma imagem', time: '1d', avatar: 'https://picsum.photos/seed/yola/100/100', online: false }
  ];

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, {
      id: Date.now().toString(),
      sender: 'Me',
      text: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    }]);
    setInput('');
  };

  return (
    <div className="h-full flex bg-white/5 border border-white/10 rounded-[40px] overflow-hidden">
      <div className="w-80 border-r border-white/10 flex flex-col">
        <div className="p-6 border-b border-white/10">
          <h2 className="text-xl font-black uppercase tracking-tighter mb-4">Mensagens</h2>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Pesquisar artistas..." 
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-pink-500/50"
            />
            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-[10px]"></i>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-hide p-4 space-y-2">
          {chats.map((chat, idx) => (
            <div 
              key={idx} 
              onClick={() => setActiveChat(idx)}
              className={`flex items-center gap-4 p-3 rounded-2xl cursor-pointer transition-all ${activeChat === idx ? 'bg-white/10' : 'hover:bg-white/5'}`}
            >
              <div className="relative">
                <img src={chat.avatar} className="w-12 h-12 rounded-xl object-cover" alt={chat.name} />
                {chat.online && <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0c001c]"></div>}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-0.5">
                  <h4 className="text-xs font-black truncate">{chat.name}</h4>
                  <span className="text-[8px] text-slate-500 uppercase">{chat.time}</span>
                </div>
                <p className="text-[10px] text-slate-400 truncate font-medium">{chat.last}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col bg-[#0c001c]/30">
        <div className="px-8 py-4 border-b border-white/10 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src={chats[activeChat].avatar} className="w-10 h-10 rounded-xl" alt="Active" />
            <div>
              <h3 className="text-sm font-black">{chats[activeChat].name}</h3>
              <p className="text-[8px] font-bold text-green-500 uppercase tracking-widest">{chats[activeChat].online ? 'Online Agora' : 'Visto há pouco'}</p>
            </div>
          </div>
          <div className="flex gap-4 text-slate-400">
            <button className="hover:text-white transition-colors"><i className="fas fa-phone-alt"></i></button>
            <button className="hover:text-white transition-colors"><i className="fas fa-video"></i></button>
            <button className="hover:text-white transition-colors"><i className="fas fa-info-circle"></i></button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-4 scrollbar-hide">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] px-5 py-3 rounded-2xl text-sm ${
                m.isMe ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white/5 border border-white/10 text-slate-300 rounded-tl-none'
              }`}>
                <p className="leading-relaxed">{m.text}</p>
                <p className="text-[7px] font-black uppercase tracking-widest mt-1 opacity-50 text-right">{m.timestamp}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 border-t border-white/10">
          <div className="flex items-center gap-4">
            <button className="text-slate-500 hover:text-white transition-colors"><i className="fas fa-plus-circle"></i></button>
            <div className="flex-1 relative">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Enviar mensagem..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-3 text-xs focus:outline-none focus:border-indigo-500/50 transition-all"
              />
            </div>
            <button 
              onClick={handleSend}
              className="bg-indigo-600 w-10 h-10 rounded-xl flex items-center justify-center hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/20"
            >
              <i className="fas fa-paper-plane text-xs"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagingSystem;
