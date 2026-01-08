
import React, { useState } from 'react';
import { User } from '../types';

interface ProfileViewProps {
  user: User;
  onUpdateUser: (user: User) => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ user, onUpdateUser }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState<User>({ ...user });

  const handleSave = () => {
    onUpdateUser(editedUser);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedUser({ ...user });
    setIsEditing(false);
  };

  const handleAvatarChange = () => {
    // Simulate avatar upload
    const randomId = Math.floor(Math.random() * 1000);
    const newAvatar = `https://picsum.photos/seed/${randomId}/200/200`;
    setEditedUser({ ...editedUser, avatar: newAvatar });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      <div className="relative h-48 lg:h-80 rounded-[40px] overflow-hidden group">
        <img 
          src="https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=1600" 
          className="w-full h-full object-cover opacity-60"
          alt="Profile Cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
        <button className="absolute top-6 right-6 bg-black/40 backdrop-blur-md p-3 rounded-2xl border border-white/10 hover:bg-white/10 transition-all">
          <i className="fas fa-camera text-xs"></i>
        </button>
      </div>

      <div className="px-6 lg:px-10 -mt-16 lg:-mt-24 relative z-10">
        <div className="flex flex-col md:flex-row items-center md:items-end gap-8 mb-8 text-center md:text-left">
          <div className="relative group">
            <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-[48px] overflow-hidden border-[6px] border-[#000] shadow-2xl shrink-0">
              <img src={isEditing ? editedUser.avatar : user.avatar} className="w-full h-full object-cover" alt={user.name} />
            </div>
            {isEditing && (
              <button 
                onClick={handleAvatarChange}
                className="absolute inset-0 bg-black/60 rounded-[48px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <i className="fas fa-sync text-white text-xl"></i>
              </button>
            )}
          </div>
          
          <div className="flex-1 pb-4 w-full">
            {isEditing ? (
              <div className="space-y-4">
                <input 
                  type="text" 
                  value={editedUser.name}
                  onChange={(e) => setEditedUser({ ...editedUser, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-2xl lg:text-3xl font-black uppercase tracking-tighter focus:border-pink-500 outline-none"
                  placeholder="Teu Nome"
                />
                <textarea 
                  value={editedUser.bio}
                  onChange={(e) => setEditedUser({ ...editedUser, bio: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-slate-300 font-medium focus:border-pink-500 outline-none resize-none"
                  placeholder="Escreve a tua biografia..."
                  rows={2}
                />
              </div>
            ) : (
              <>
                <div className="flex flex-col md:flex-row items-center gap-4 mb-2 justify-center md:justify-start">
                  <h2 className="text-3xl lg:text-4xl font-black tracking-tighter uppercase">{user.name}</h2>
                  {user.role === 'admin' && (
                    <span className="bg-pink-600/20 text-pink-500 text-[9px] font-black uppercase px-2 py-1 rounded-md tracking-widest border border-pink-500/30">Admin</span>
                  )}
                </div>
                <p className="text-slate-400 text-sm max-w-xl font-medium mb-4">{user.bio}</p>
              </>
            )}
            
            <div className="flex justify-center md:justify-start gap-6 mt-4">
              <div className="text-center">
                <p className="text-xl font-black leading-none">{user.followers.toLocaleString()}</p>
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Seguidores</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-black leading-none">{user.following.toLocaleString()}</p>
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Seguindo</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-black leading-none">1.2k</p>
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Posts</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4 pb-4 w-full md:w-auto justify-center">
            {isEditing ? (
              <>
                <button 
                  onClick={handleSave}
                  className="flex-1 md:flex-none bg-pink-600 text-white px-8 py-3 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:scale-105 transition-transform shadow-lg glow-pink"
                >
                  Guardar
                </button>
                <button 
                  onClick={handleCancel}
                  className="flex-1 md:flex-none bg-white/10 px-8 py-3 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-white/20 transition-all"
                >
                  Cancelar
                </button>
              </>
            ) : (
              <>
                <button 
                  onClick={() => setIsEditing(true)}
                  className="flex-1 md:flex-none bg-white text-black px-8 py-3 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:scale-105 transition-transform"
                >
                  Editar Perfil
                </button>
                <button className="flex-1 md:flex-none bg-white/10 px-4 py-3 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-white/20 transition-all">
                  <i className="fas fa-ellipsis-h"></i>
                </button>
              </>
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1 p-1 bg-white/5 rounded-2xl border border-white/10 mb-8">
          <button className="py-3 text-[10px] font-black uppercase tracking-widest bg-white/10 rounded-xl">Posts</button>
          <button className="py-3 text-[10px] font-black uppercase tracking-widest hover:bg-white/5 transition-all">Media</button>
          <button className="py-3 text-[10px] font-black uppercase tracking-widest hover:bg-white/5 transition-all">Curtidas</button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="aspect-square rounded-2xl overflow-hidden cursor-pointer group">
              <img src={`https://picsum.photos/seed/profile${i}/400/400`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Work" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
