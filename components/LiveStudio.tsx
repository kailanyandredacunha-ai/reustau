
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI } from "@google/genai";

const LiveStudio: React.FC = () => {
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
    { role: 'ai', text: "Olá! Sou o teu assistente GMC Studio Pro. Queres compor uma letra ou analisar um ritmo?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userText = input;
    setInput("");
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userText,
        config: {
          systemInstruction: "És o assistente virtual da GMC Universal, um estúdio de música profissional em Angola. Ajuda artistas a escrever letras (Kuduro, Semba, Kizomba, Rap), dá dicas de produção e marketing musical. Mantém um tom inspirador, profissional e culturalmente ligado a Angola.",
          temperature: 0.8,
        }
      });

      const aiResponse = response.text || "Desculpa, tive um problema técnico. Vamos tentar novamente?";
      setMessages(prev => [...prev, { role: 'ai', text: aiResponse }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', text: "Erro ao conectar com o Studio Pro. Verifica a tua conexão." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#0c001c] rounded-[40px] border border-white/10 overflow-hidden relative">
      <div className="bg-gradient-to-r from-pink-600/20 to-purple-600/20 px-8 py-6 border-b border-white/5 flex items-center justify-between shrink-0">
        <div>
          <h2 className="text-xl font-black uppercase tracking-tighter flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Studio Pro AI
          </h2>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Co-Produção Criativa Inteligente</p>
        </div>
        <div className="flex gap-2">
           <button className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
             <i className="fas fa-microphone text-xs"></i>
           </button>
           <button className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
             <i className="fas fa-cog text-xs"></i>
           </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide"
      >
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] px-6 py-4 rounded-3xl text-sm ${
              m.role === 'user' 
                ? 'bg-pink-600 text-white rounded-tr-none shadow-lg' 
                : 'bg-white/5 border border-white/10 text-slate-200 rounded-tl-none'
            }`}>
              <p className="leading-relaxed whitespace-pre-wrap">{m.text}</p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white/5 border border-white/10 px-6 py-4 rounded-3xl rounded-tl-none flex gap-1">
              <span className="w-1.5 h-1.5 bg-pink-500 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-pink-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-pink-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 border-t border-white/5 bg-[#0c001c]/80 backdrop-blur-xl shrink-0">
        <div className="relative group">
          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Escreve uma letra ou pede ajuda na produção..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-6 pr-14 py-4 text-sm focus:outline-none focus:border-pink-500/50 transition-all placeholder:text-slate-600"
          />
          <button 
            onClick={handleSend}
            disabled={isTyping}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-pink-600 rounded-xl flex items-center justify-center hover:bg-pink-700 transition-all shadow-lg disabled:opacity-50"
          >
            <i className="fas fa-paper-plane text-xs"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LiveStudio;
