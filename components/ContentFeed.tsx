
import React from 'react';
import { Post } from '../types';

const ContentFeed: React.FC = () => {
  const mockPosts: Post[] = [
    {
      id: '1',
      author: { name: 'Cef Tanzy', avatar: 'https://picsum.photos/seed/cef/100/100' },
      content: "Preparando o próximo hit no GMC Studio Pro! O que acham desta vibe?",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800",
      likes: 12400,
      comments: 543,
      timestamp: '15m atrás'
    },
    {
      id: '2',
      author: { name: 'Pérola', avatar: 'https://picsum.photos/seed/perola/100/100' },
      content: "A música é o que nos une. Angola no topo! 🇦🇴✨",
      likes: 32100,
      comments: 1200,
      timestamp: '1h atrás'
    }
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {mockPosts.map(post => (
        <div key={post.id} className="bg-white/5 border border-white/10 rounded-[32px] overflow-hidden p-6">
          <div className="flex items-center gap-4 mb-4">
            <img src={post.author.avatar} className="w-12 h-12 rounded-full border border-pink-500/30" alt="Avatar" />
            <div>
              <h4 className="text-sm font-black tracking-tight">{post.author.name}</h4>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{post.timestamp}</p>
            </div>
          </div>
          <p className="text-sm text-slate-300 mb-4 leading-relaxed">{post.content}</p>
          {post.image && (
            <img src={post.image} className="w-full h-80 object-cover rounded-2xl mb-4" alt="Post content" />
          )}
          <div className="flex items-center gap-6">
            <button className="flex items-center gap-2 text-slate-400 hover:text-pink-500 transition-colors">
              <i className="far fa-heart"></i>
              <span className="text-xs font-bold">{post.likes.toLocaleString()}</span>
            </button>
            <button className="flex items-center gap-2 text-slate-400 hover:text-blue-500 transition-colors">
              <i className="far fa-comment"></i>
              <span className="text-xs font-bold">{post.comments.toLocaleString()}</span>
            </button>
            <button className="ml-auto text-slate-400 hover:text-white transition-colors">
              <i className="far fa-share-square"></i>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContentFeed;
