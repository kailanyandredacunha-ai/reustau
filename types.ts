
export enum AppView {
  HOME = 'home',
  LOGIN = 'login',
  DASHBOARD = 'dashboard',
  FEED = 'feed',
  PODCASTS = 'podcasts',
  MESSAGES = 'messages',
  LIVE_STUDIO = 'studio',
  UPLOAD = 'upload',
  PROFILE = 'profile',
  SETTINGS = 'settings'
}

export interface User {
  name: string;
  email: string;
  role: 'admin' | 'user' | 'artist';
  avatar?: string;
  bio?: string;
  followers: number;
  following: number;
  location: string;
  privacySettings: {
    showEmail: boolean;
    showLocation: boolean;
    showStats: boolean;
    allowMessages: boolean;
  };
}

export interface Story {
  id: string;
  type: 'image' | 'video';
  content: string;
  timestamp: number;
}

export interface Post {
  id: string;
  author: Partial<User>;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  timestamp: string;
}

export interface Podcast {
  id: string;
  title: string;
  host: string;
  cover: string;
  episodes: number;
  category: string;
}

export interface Message {
  id: string;
  sender: string;
  text: string;
  timestamp: string;
  isMe: boolean;
}
