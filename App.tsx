
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useNavigate, Navigate, useLocation } from 'react-router-dom';
import { AppView, User, Story } from './types';
import LiveStudio from './components/LiveStudio';
import AfricellBanner from './components/AfricellBanner';
import MusicNewsSidebar from './components/MusicNewsSidebar';
import AuthForm from './components/AuthForm';
import ContentFeed from './components/ContentFeed';
import UploadContent from './components/UploadContent';
import ProfileView from './components/ProfileView';
import MessagingSystem from './components/MessagingSystem';
import PodcastView from './components/PodcastView';
import SettingsView from './components/SettingsView';
import DashboardView from './components/DashboardView';
import HomeView from './components/HomeView';
import Footer from './components/Footer';

const AppContent: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('gmc_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('gmc_user', JSON.stringify(u));
    navigate('/' + AppView.DASHBOARD);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('gmc_user');
    navigate('/' + AppView.HOME);
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('gmc_user', JSON.stringify(updatedUser));
  };

  const isActive = (view: AppView) => location.pathname === `/${view}`;
  const isPublicPage = location.pathname === '/' || location.pathname === '/' + AppView.HOME || location.pathname === '/' + AppView.LOGIN;

  const navItems = [
    { view: AppView.DASHBOARD, label: 'Início', icon: 'fa-house' },
    { view: AppView.FEED, label: 'Feed', icon: 'fa-layer-group' },
    { view: AppView.PODCASTS, label: 'Podcasts', icon: 'fa-microphone' },
    { view: AppView.LIVE_STUDIO, label: 'Studio', icon: 'fa-wand-magic-sparkles' },
    { view: AppView.PROFILE, label: 'Perfil', icon: 'fa-user' },
  ];

  return (
    <div className="min-h-screen bg-[#000000] text-slate-100 flex flex-col font-sans relative">
      <AfricellBanner />

      <header className={`border-b border-white/5 sticky top-0 z-[100] backdrop-blur-2xl transition-all ${isPublicPage && !user ? 'bg-black/60' : 'bg-[#0c001c]/95'}`}>
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex justify-between items-center">
          
          <div className="flex items-center gap-3 cursor-pointer shrink-0" onClick={() => navigate('/')}>
            <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-700 rounded-xl flex items-center justify-center shadow-lg glow-pink">
              <i className="fas fa-play text-xs text-white"></i>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-black tracking-tighter leading-none uppercase">GMC <span className="text-pink-500">UNIVERSAL</span></h1>
              <p className="text-[7px] font-bold text-slate-500 tracking-[0.3em] uppercase">Global Music Channel</p>
            </div>
          </div>

          {user ? (
            <nav className="hidden lg:flex items-center gap-8 text-[10px] font-black uppercase tracking-widest text-slate-400">
              <button onClick={() => navigate('/' + AppView.DASHBOARD)} className={`hover:text-pink-500 transition-all ${isActive(AppView.DASHBOARD) ? 'text-white border-b-2 border-pink-500 pb-1' : ''}`}>Dashboard</button>
              <button onClick={() => navigate('/' + AppView.FEED)} className={`hover:text-pink-500 transition-all ${isActive(AppView.FEED) ? 'text-white border-b-2 border-pink-500 pb-1' : ''}`}>Feed Social</button>
              <button onClick={() => navigate('/' + AppView.PODCASTS)} className={`hover:text-pink-500 transition-all ${isActive(AppView.PODCASTS) ? 'text-white border-b-2 border-pink-500 pb-1' : ''}`}>Podcasts</button>
              <button onClick={() => navigate('/' + AppView.LIVE_STUDIO)} className={`hover:text-pink-500 transition-all ${isActive(AppView.LIVE_STUDIO) ? 'text-white border-b-2 border-pink-500 pb-1' : ''}`}>Studio AI</button>
            </nav>
          ) : (
            <nav className="hidden lg:flex items-center gap-8 text-[10px] font-black uppercase tracking-widest text-slate-400">
              <button onClick={() => navigate('/')} className="hover:text-white transition-all">Home</button>
              <button className="hover:text-white transition-all">Artistas</button>
              <button className="hover:text-white transition-all">Sobre</button>
              <button className="hover:text-white transition-all">Anunciar</button>
            </nav>
          )}

          <div className="flex items-center gap-4 lg:gap-6">
            {user ? (
              <>
                <button 
                  onClick={() => navigate('/' + AppView.UPLOAD)}
                  className="hidden md:flex items-center gap-2 bg-pink-600 px-5 py-2.5 rounded-full text-[9px] font-black uppercase tracking-widest hover:bg-pink-700 transition-all shadow-lg glow-pink"
                >
                  <i className="fas fa-plus text-[8px]"></i> Publicar
                </button>
                <button onClick={() => navigate('/' + AppView.PROFILE)} className="group flex items-center gap-3 bg-white/5 border border-white/10 pl-1 pr-1 sm:pr-4 py-1 rounded-full hover:bg-white/10 transition-all">
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-pink-500/50">
                    <img src={user.avatar} className="w-full h-full object-cover" alt="Perfil" />
                  </div>
                  <span className="hidden sm:block text-[9px] font-black uppercase tracking-widest text-slate-300 group-hover:text-white transition-colors">{user.name}</span>
                </button>
              </>
            ) : (
              <div className="flex gap-4">
                <button 
                  onClick={() => navigate('/' + AppView.LOGIN)}
                  className="text-[10px] font-black uppercase tracking-widest text-white hover:text-pink-500 transition-all"
                >
                  Entrar
                </button>
                <button 
                  onClick={() => navigate('/' + AppView.LOGIN)}
                  className="bg-white text-black px-6 py-2.5 rounded-full text-[9px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all shadow-lg"
                >
                  Registar
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className={`flex-1 max-w-[1600px] mx-auto w-full flex flex-col lg:flex-row gap-6 p-0 lg:p-6 overflow-hidden ${user ? 'pb-24 lg:pb-6' : ''}`}>
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          <Routes>
            <Route path="/" element={<HomeView />} />
            <Route path={`/${AppView.HOME}`} element={<HomeView />} />
            <Route path={`/${AppView.LOGIN}`} element={<AuthForm onLogin={handleLogin} />} />
            
            {/* Rotas Protegidas */}
            <Route path={`/${AppView.DASHBOARD}`} element={user ? <DashboardView user={user} /> : <Navigate to="/" />} />
            <Route path={`/${AppView.FEED}`} element={user ? <ContentFeed /> : <Navigate to="/" />} />
            <Route path={`/${AppView.PODCASTS}`} element={user ? <PodcastView /> : <Navigate to="/" />} />
            <Route path={`/${AppView.MESSAGES}`} element={user ? <MessagingSystem /> : <Navigate to="/" />} />
            <Route path={`/${AppView.LIVE_STUDIO}`} element={user ? <LiveStudio /> : <Navigate to="/" />} />
            <Route path={`/${AppView.UPLOAD}`} element={user ? <UploadContent /> : <Navigate to="/" />} />
            <Route path={`/${AppView.PROFILE}`} element={user ? <ProfileView user={user} onUpdateUser={handleUpdateUser} /> : <Navigate to="/" />} />
            <Route path={`/${AppView.SETTINGS}`} element={user ? <SettingsView user={user} onUpdateUser={handleUpdateUser} onLogout={handleLogout} /> : <Navigate to="/" />} />
          </Routes>
          
          {/* Footer só aparece em páginas públicas ou no final do scroll do app */}
          <Footer />
        </div>
        
        {user && !isPublicPage && (
          <aside className="hidden xl:block w-80 shrink-0 p-6 lg:p-0">
            <MusicNewsSidebar />
          </aside>
        )}
      </main>

      {/* Mobile Bottom Navigation (Apenas se logado e em páginas de App) */}
      {user && !isPublicPage && (
        <nav className="fixed bottom-0 left-0 right-0 lg:hidden bg-[#0c001c]/90 backdrop-blur-2xl border-t border-white/5 z-[110] flex items-center justify-around px-2 py-3">
          {navItems.map((item) => (
            <button
              key={item.view}
              onClick={() => navigate('/' + item.view)}
              className="flex flex-col items-center gap-1 group transition-all"
            >
              <div className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all ${isActive(item.view) ? 'bg-pink-600 text-white shadow-lg glow-pink' : 'text-slate-500 group-hover:text-slate-300'}`}>
                <i className={`fas ${item.icon} text-sm`}></i>
              </div>
              <span className={`text-[8px] font-black uppercase tracking-widest ${isActive(item.view) ? 'text-pink-500' : 'text-slate-600'}`}>
                {item.label}
              </span>
            </button>
          ))}
        </nav>
      )}
    </div>
  );
};

const App: React.FC = () => (
  <HashRouter>
    <AppContent />
  </HashRouter>
);

export default App;
