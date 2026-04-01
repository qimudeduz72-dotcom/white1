import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams } from 'react-router-dom';

// --- Mock Data ---
const CATEGORIES = [
  { id: 1, title: 'Premiere Pro Basics on Mac', desc: 'Installation, interface, and first steps for beginners.', topics: 124, icon: '🎬' },
  { id: 2, title: 'Editing for Social Media', desc: 'Reels, TikTok, YouTube Shorts - engagement secrets.', topics: 89, icon: '📱' },
  { id: 3, title: 'Hardware & Optimization', desc: 'How to speed up rendering on MacBook Air/Pro M1/M2/M3.', topics: 56, icon: '💻' },
  { id: 4, title: 'Effects & Color Grading', desc: 'Simple techniques to make your videos look expensive.', topics: 42, icon: '🎨' },
];

const TOPICS = [
  { id: 1, catId: 1, title: 'How to import iPhone video without losing quality?', author: 'Anonymous', replies: 15, views: 1200, date: '2 hours ago' },
  { id: 2, catId: 1, title: 'Premiere Pro crashes on MacBook Air M1. What to do?', author: 'Anonymous', replies: 32, views: 850, date: '5 hours ago' },
  { id: 3, catId: 1, title: 'Best shortcuts for beginners', author: 'Admin', replies: 8, views: 3400, date: 'Yesterday' },
  { id: 4, catId: 2, title: 'How to make subtitles like MrBeast?', author: 'Anonymous', replies: 21, views: 5600, date: '3 days ago' },
  { id: 5, catId: 3, title: 'Is 8GB RAM enough for 4K editing on M2?', author: 'Anonymous', replies: 45, views: 8900, date: '1 week ago' },
  { id: 6, catId: 4, title: 'My favorite LUTs for travel videos', author: 'Anonymous', replies: 12, views: 2300, date: '4 days ago' },
];

const POSTS = [
  { id: 1, topicId: 1, author: 'Anonymous', role: 'Member', text: "Hi everyone! I'm shooting on iPhone 15 Pro in ProRes, but when I drop it into Premiere on my Mac, the colors look washed out. What am I doing wrong?", date: '2 hours ago' },
  { id: 2, topicId: 1, author: 'Anonymous', role: 'Expert', text: "It's likely a color space issue. iPhone shoots in HDR (Rec.2100 HLG), and Premiere might interpret it as Rec.709 by default. Right-click the clip -> Modify -> Interpret Footage -> Color Management and select the correct profile.", date: '1 hour ago' },
  { id: 3, topicId: 1, author: 'Anonymous', role: 'Member', text: "Wow, thanks! That helped! Now the colors are as vibrant as on the phone.", date: '30 min ago' },
  { id: 4, topicId: 5, author: 'Anonymous', role: 'Member', text: "I'm planning to buy a MacBook Air M2 with 8GB RAM. Will it handle 4K editing in Premiere Pro smoothly?", date: '1 week ago' },
  { id: 5, topicId: 5, author: 'Anonymous', role: 'Expert', text: "Honestly, 8GB is the bare minimum. It will work thanks to Apple Silicon's unified memory, but you'll see a lot of 'Swap' usage which can slow down the system over time. If you can, upgrade to 16GB. If not, use Proxies!", date: '6 days ago' },
];

// --- Components ---

const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen flex flex-col bg-[#0a0a0a] text-white">
    <header className="sticky top-0 z-50 glass border-b border-[#333] px-4 py-3">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-[#9999ff] rounded-lg flex items-center justify-center font-bold text-black group-hover:scale-110 transition-transform">V</div>
          <span className="text-xl font-bold tracking-tight">videomac</span>
        </Link>
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex gap-6 text-sm font-medium text-zinc-400">
            <Link to="/" className="hover:text-white transition-colors">Forum</Link>
            <Link to="/guides" className="hover:text-white transition-colors">Guides</Link>
            <Link to="/resources" className="hover:text-white transition-colors">Resources</Link>
            <Link to="/about" className="hover:text-white transition-colors">About</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/search" className="p-2 hover:bg-zinc-800 rounded-full transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </Link>
          </div>
        </div>
      </div>
    </header>

    <main className="flex-grow container mx-auto px-4 py-8 max-w-5xl">
      {children}
    </main>

    <footer className="border-t border-[#333] py-8 mt-12 text-center text-zinc-500 text-sm">
      <div className="container mx-auto">
        <p>&copy; 2026 videomac — Mac Video Creators Community</p>
        <p className="mt-2">Built for bloggers and creators</p>
      </div>
    </footer>
  </div>
);

const Home = ({ topics, onNewTopic }: { topics: any[], onNewTopic: () => void }) => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Welcome to videomac</h1>
        <p className="text-zinc-400 mt-2 text-lg">The ultimate Adobe Premiere Pro community for Mac</p>
      </div>
      <button 
        onClick={onNewTopic}
        className="bg-[#9999ff] hover:bg-[#8888ee] text-black font-bold px-6 py-2.5 rounded-full transition-all hover:scale-105 active:scale-95"
      >
        New Topic
      </button>
    </div>

    <div className="grid gap-4 md:grid-cols-2">
      {CATEGORIES.map(cat => (
        <Link key={cat.id} to={`/category/${cat.id}`} className="glass p-6 rounded-2xl card-hover group">
          <div className="flex items-start gap-4">
            <div className="text-4xl bg-zinc-900 w-16 h-16 rounded-xl flex items-center justify-center border border-zinc-800 group-hover:border-[#9999ff]/30 transition-colors">
              {cat.icon}
            </div>
            <div className="flex-grow">
              <h2 className="text-xl font-bold group-hover:text-[#9999ff] transition-colors">{cat.title}</h2>
              <p className="text-zinc-400 text-sm mt-1 leading-relaxed">{cat.desc}</p>
              <div className="flex items-center gap-4 mt-4 text-xs font-medium text-zinc-500">
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                  {topics.filter(t => t.catId === cat.id).length} topics
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  {topics.filter(t => t.catId === cat.id).reduce((acc, t) => acc + t.views, 0)} views
                </span>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>

    <div className="mt-12">
      <h2 className="text-2xl font-bold mb-6">Featured Guides</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { title: 'Top 10 Shortcuts', icon: '⌨️', color: 'bg-blue-500/10 text-blue-400' },
          { title: 'M1/M2/M3 Optimization', icon: '🚀', color: 'bg-purple-500/10 text-purple-400' },
          { title: 'Color Grading 101', icon: '🎨', color: 'bg-orange-500/10 text-orange-400' },
        ].map((guide, i) => (
          <Link key={i} to="/guides" className="glass p-5 rounded-2xl flex items-center gap-4 hover:border-zinc-700 transition-all">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${guide.color}`}>
              {guide.icon}
            </div>
            <span className="font-bold">{guide.title}</span>
          </Link>
        ))}
      </div>
    </div>
  </div>
);

const CategoryPage = ({ topics, onNewTopic }: { topics: any[], onNewTopic: (catId: number) => void }) => {
  const { id } = useParams();
  const category = CATEGORIES.find(c => c.id === Number(id)) || CATEGORIES[0];
  const categoryTopics = topics.filter(t => t.catId === category.id);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-2 text-sm text-zinc-500">
        <Link to="/" className="hover:text-white transition-colors">Home</Link>
        <span>/</span>
        <span className="text-zinc-300">{category.title}</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">{category.title}</h1>
        <button 
          onClick={() => onNewTopic(category.id)}
          className="bg-zinc-800 hover:bg-zinc-700 text-white font-medium px-5 py-2 rounded-full transition-colors border border-zinc-700"
        >
          New Topic
        </button>
      </div>

      <div className="glass rounded-2xl overflow-hidden border border-zinc-800">
        <div className="grid grid-cols-1 divide-y divide-zinc-800">
          {categoryTopics.map(topic => (
            <Link key={topic.id} to={`/topic/${topic.id}`} className="p-5 hover:bg-zinc-900/50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-lg">💬</div>
                <div>
                  <h2 className="font-bold text-lg hover:text-[#9999ff] transition-colors">{topic.title}</h2>
                  <div className="flex items-center gap-3 text-xs text-zinc-500 mt-1">
                    <span>Author: <span className="text-zinc-300">{topic.author}</span></span>
                    <span>•</span>
                    <span>{topic.date}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-8 text-sm text-zinc-500 ml-14 md:ml-0">
                <div className="text-center">
                  <div className="text-zinc-300 font-bold">{topic.replies}</div>
                  <div className="text-[10px] uppercase tracking-wider">replies</div>
                </div>
                <div className="text-center">
                  <div className="text-zinc-300 font-bold">{topic.views}</div>
                  <div className="text-[10px] uppercase tracking-wider">views</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

const TopicPage = ({ topics, posts, onReply }: { topics: any[], posts: any[], onReply: (text: string) => void }) => {
  const { id } = useParams();
  const topic = topics.find(t => t.id === Number(id)) || topics[0];
  const category = CATEGORIES.find(c => c.id === topic.catId) || CATEGORIES[0];
  const topicPosts = posts.filter(p => p.topicId === topic.id);
  const [replyText, setReplyText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleReply = () => {
    if (!replyText.trim()) return;
    setIsSubmitting(true);
    // Simulate network request
    setTimeout(() => {
      onReply(replyText);
      setReplyText('');
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-2 text-sm text-zinc-500">
        <Link to="/" className="hover:text-white transition-colors">Home</Link>
        <span>/</span>
        <Link to={`/category/${category.id}`} className="hover:text-white transition-colors">{category.title}</Link>
        <span>/</span>
        <span className="text-zinc-300 truncate max-w-[200px]">{topic.title}</span>
      </div>

      <h1 className="text-3xl font-bold tracking-tight leading-tight">{topic.title}</h1>

      <div className="space-y-4">
        {topicPosts.map((post, index) => (
          <div key={post.id} className={`glass rounded-2xl p-6 flex flex-col md:flex-row gap-6 ${index === 0 ? 'border-[#9999ff]/20' : ''}`}>
            <div className="md:w-32 flex flex-col items-center text-center gap-2">
              <div className="w-16 h-16 rounded-2xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-500">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              </div>
              <div>
                <div className="font-bold text-sm">{post.author}</div>
                <div className={`text-[10px] px-2 py-0.5 rounded-full mt-1 inline-block ${post.role === 'Expert' ? 'bg-[#9999ff]/20 text-[#9999ff]' : 'bg-zinc-800 text-zinc-400'}`}>
                  {post.role}
                </div>
              </div>
            </div>
            <div className="flex-grow flex flex-col justify-between">
              <div className="text-zinc-300 leading-relaxed whitespace-pre-wrap">
                {post.text}
              </div>
              <div className="mt-6 flex items-center justify-between text-xs text-zinc-500">
                <span>Posted: {post.date}</span>
                <div className="flex gap-4">
                  <button className="hover:text-white transition-colors">Report</button>
                  <button className="hover:text-white transition-colors font-bold">Reply</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="glass rounded-2xl p-6 mt-8">
        <h3 className="font-bold mb-4">Your Reply</h3>
        <textarea 
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-zinc-300 focus:outline-none focus:border-[#9999ff] transition-colors min-h-[150px]"
          placeholder="Write your reply here..."
          disabled={isSubmitting}
        ></textarea>
        <div className="flex justify-end mt-4">
          <button 
            onClick={handleReply}
            disabled={isSubmitting || !replyText.trim()}
            className="bg-[#9999ff] hover:bg-[#8888ee] text-black font-bold px-8 py-2.5 rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-4 w-4 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                Posting...
              </>
            ) : 'Post Reply'}
          </button>
        </div>
      </div>
    </div>
  );
};

const GuidesPage = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <h1 className="text-4xl font-bold tracking-tight">Essential Guides</h1>
    <div className="grid gap-6 md:grid-cols-2">
      <div className="glass p-8 rounded-3xl border border-zinc-800">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">⌨️ Keyboard Shortcuts</h2>
        <ul className="space-y-3 text-zinc-400">
          <li className="flex justify-between border-b border-zinc-800 pb-2"><span>Selection Tool</span> <kbd className="bg-zinc-800 px-2 py-1 rounded text-white text-xs">V</kbd></li>
          <li className="flex justify-between border-b border-zinc-800 pb-2"><span>Razor Tool (Cut)</span> <kbd className="bg-zinc-800 px-2 py-1 rounded text-white text-xs">C</kbd></li>
          <li className="flex justify-between border-b border-zinc-800 pb-2"><span>Ripple Delete</span> <kbd className="bg-zinc-800 px-2 py-1 rounded text-white text-xs">Shift + Del</kbd></li>
          <li className="flex justify-between border-b border-zinc-800 pb-2"><span>Export Media</span> <kbd className="bg-zinc-800 px-2 py-1 rounded text-white text-xs">Cmd + M</kbd></li>
          <li className="flex justify-between border-b border-zinc-800 pb-2"><span>Undo</span> <kbd className="bg-zinc-800 px-2 py-1 rounded text-white text-xs">Cmd + Z</kbd></li>
        </ul>
      </div>
      <div className="glass p-8 rounded-3xl border border-zinc-800">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">🚀 Optimization Tips</h2>
        <div className="space-y-4 text-zinc-400">
          <div>
            <h3 className="text-white font-bold">Use Proxies</h3>
            <p className="text-sm">If your 4K footage is lagging, create low-res proxies. Premiere will edit smoothly and use originals for export.</p>
          </div>
          <div>
            <h3 className="text-white font-bold">Memory Allocation</h3>
            <p className="text-sm">Go to {"Preferences > Memory"} and ensure Premiere has at least 70% of your RAM allocated.</p>
          </div>
          <div>
            <h3 className="text-white font-bold">Clear Cache</h3>
            <p className="text-sm">Regularly clear your Media Cache to free up space and prevent random crashes.</p>
          </div>
        </div>
      </div>
      <div className="glass p-8 rounded-3xl border border-zinc-800">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">📱 Social Media Export</h2>
        <div className="space-y-4 text-zinc-400">
          <p className="text-sm">Best settings for Instagram/TikTok:</p>
          <ul className="list-disc list-inside text-sm space-y-1">
            <li>Format: H.264</li>
            <li>Resolution: 1080 x 1920 (Vertical)</li>
            <li>Frame Rate: 30 fps or 60 fps</li>
            <li>Bitrate: 10-15 Mbps (VBR 1-pass)</li>
            <li>Audio: AAC, 320kbps, 48kHz</li>
          </ul>
        </div>
      </div>
      <div className="glass p-8 rounded-3xl border border-zinc-800">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">🎨 Basic Color Correction</h2>
        <div className="space-y-4 text-zinc-400">
          <p className="text-sm">The "Lumetri Color" workflow:</p>
          <ol className="list-decimal list-inside text-sm space-y-1">
            <li>White Balance (use the eyedropper)</li>
            <li>Exposure & Contrast</li>
            <li>Highlights & Shadows (bring back detail)</li>
            <li>Saturation (don't overdo it!)</li>
            <li>Vignette (subtle focus on subject)</li>
          </ol>
        </div>
      </div>
    </div>
  </div>
);

const ResourcesPage = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <h1 className="text-4xl font-bold tracking-tight">Free Resources</h1>
    <p className="text-zinc-400">Download presets, templates, and assets for your next project.</p>
    <div className="grid gap-6 md:grid-cols-3">
      {[
        { title: 'Cinematic LUTs Pack', type: 'Color Presets', size: '12MB', icon: '🌈' },
        { title: 'Social Media Lower Thirds', type: 'MOGRT Template', size: '45MB', icon: '🏷️' },
        { title: 'Smooth Transitions Pack', type: 'Premiere Presets', size: '8MB', icon: '🔄' },
        { title: 'Glitch Sound Effects', type: 'WAV Audio', size: '120MB', icon: '🔊' },
        { title: 'YouTube End Screen', type: 'Overlay', size: '5MB', icon: '📺' },
        { title: 'Film Grain Overlays', type: '4K Video', size: '1.2GB', icon: '🎞️' },
      ].map((res, i) => (
        <div key={i} className="glass p-6 rounded-3xl border border-zinc-800 hover:border-[#9999ff]/50 transition-all group">
          <div className="text-4xl mb-4">{res.icon}</div>
          <h3 className="font-bold text-lg group-hover:text-[#9999ff] transition-colors">{res.title}</h3>
          <p className="text-zinc-500 text-sm mt-1">{res.type}</p>
          <div className="flex items-center justify-between mt-6">
            <span className="text-xs text-zinc-600 font-mono">{res.size}</span>
            <button className="text-[#9999ff] text-sm font-bold hover:underline">Download</button>
          </div>
        </div>
      ))}
    </div>

    <div className="mt-12 space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Useful Links</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="glass p-6 rounded-3xl border border-zinc-800 space-y-4">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 24 24"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.1 2.48-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.36 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
            App Store
          </h3>
          <ul className="space-y-2 text-sm">
            <li><a href="https://apps.apple.com/us/app/adobe-premiere-rush-for-video/id1188764408" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-[#9999ff] transition-colors flex items-center justify-between">Adobe Premiere Rush <span>↗</span></a></li>
            <li><a href="https://apps.apple.com/us/app/final-cut-pro/id424389933" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-[#9999ff] transition-colors flex items-center justify-between">Final Cut Pro <span>↗</span></a></li>
            <li><a href="https://apps.apple.com/us/app/davinci-resolve/id1581363826" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-[#9999ff] transition-colors flex items-center justify-between">DaVinci Resolve <span>↗</span></a></li>
            <li><a href="https://apps.apple.com/us/app/capcut-video-editor/id1500855883" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-[#9999ff] transition-colors flex items-center justify-between">CapCut <span>↗</span></a></li>
          </ul>
        </div>
        <div className="glass p-6 rounded-3xl border border-zinc-800 space-y-4">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <svg className="w-5 h-5 text-zinc-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12.09 2.91L10.18 4.82L12.09 6.73L14 4.82L12.09 2.91M12.09 8.64L10.18 10.55L12.09 12.46L14 10.55L12.09 8.64M12.09 14.37L10.18 16.28L12.09 18.19L14 16.28L12.09 14.37M12.09 20.1L10.18 22.01L12.09 23.92L14 22.01L12.09 20.1M18.73 2.91L16.82 4.82L18.73 6.73L20.64 4.82L18.73 2.91M18.73 8.64L16.82 10.55L18.73 12.46L20.64 10.55L18.73 8.64M18.73 14.37L16.82 16.28L18.73 18.19L20.64 16.28L18.73 14.37M18.73 20.1L16.82 22.01L18.73 23.92L20.64 22.01L18.73 20.1M5.45 2.91L3.54 4.82L5.45 6.73L7.36 4.82L5.45 2.91M5.45 8.64L3.54 10.55L5.45 12.46L7.36 10.55L5.45 8.64M5.45 14.37L3.54 16.28L5.45 18.19L7.36 16.28L5.45 14.37M5.45 20.1L3.54 22.01L5.45 23.92L7.36 22.01L5.45 20.1"/></svg>
            Wikipedia
          </h3>
          <ul className="space-y-2 text-sm">
            <li><a href="https://en.wikipedia.org/wiki/Video_editing" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-[#9999ff] transition-colors flex items-center justify-between">Video Editing <span>↗</span></a></li>
            <li><a href="https://en.wikipedia.org/wiki/Adobe_Premiere_Pro" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-[#9999ff] transition-colors flex items-center justify-between">Adobe Premiere Pro <span>↗</span></a></li>
            <li><a href="https://en.wikipedia.org/wiki/Non-linear_editing" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-[#9999ff] transition-colors flex items-center justify-between">Non-linear Editing <span>↗</span></a></li>
            <li><a href="https://en.wikipedia.org/wiki/Color_grading" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-[#9999ff] transition-colors flex items-center justify-between">Color Grading <span>↗</span></a></li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

const AboutPage = () => (
  <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <h1 className="text-4xl font-bold tracking-tight text-center">About videomac</h1>
    <div className="glass p-8 rounded-3xl border border-zinc-800 space-y-6 text-zinc-300 leading-relaxed">
      <p>
        Welcome to <span className="text-[#9999ff] font-bold">videomac</span>, the premier community for video editors using Adobe Premiere Pro on Apple hardware.
      </p>
      <p>
        Our mission is to help creators—from beginners to professionals—master the art of video editing on the Mac platform. Whether you're editing on a MacBook Air M1 or a Mac Studio Ultra, we're here to help you optimize your workflow and create stunning content.
      </p>
      <div className="grid grid-cols-2 gap-8 py-6 border-y border-zinc-800">
        <div className="text-center">
          <div className="text-3xl font-bold text-white">15k+</div>
          <div className="text-sm text-zinc-500">Members</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-white">50k+</div>
          <div className="text-sm text-zinc-500">Topics</div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white">Quick Links</h3>
        <div className="flex flex-wrap gap-3">
          <a href="https://apps.apple.com/us/app/adobe-premiere-rush-for-video/id1188764408" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-sm hover:border-[#9999ff]/50 transition-all flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.1 2.48-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.36 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
            App Store
          </a>
          <a href="https://en.wikipedia.org/wiki/Video_editing" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-sm hover:border-[#9999ff]/50 transition-all flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12.09 2.91L10.18 4.82L12.09 6.73L14 4.82L12.09 2.91M12.09 8.64L10.18 10.55L12.09 12.46L14 10.55L12.09 8.64M12.09 14.37L10.18 16.28L12.09 18.19L14 16.28L12.09 14.37M12.09 20.1L10.18 22.01L12.09 23.92L14 22.01L12.09 20.1M18.73 2.91L16.82 4.82L18.73 6.73L20.64 4.82L18.73 2.91M18.73 8.64L16.82 10.55L18.73 12.46L20.64 10.55L18.73 8.64M18.73 14.37L16.82 16.28L18.73 18.19L20.64 16.28L18.73 14.37M18.73 20.1L16.82 22.01L18.73 23.92L20.64 22.01L18.73 20.1M5.45 2.91L3.54 4.82L5.45 6.73L7.36 4.82L5.45 2.91M5.45 8.64L3.54 10.55L5.45 12.46L7.36 10.55L5.45 8.64M5.45 14.37L3.54 16.28L5.45 18.19L7.36 16.28L5.45 14.37M5.45 20.1L3.54 22.01L5.45 23.92L7.36 22.01L5.45 20.1"/></svg>
            Wikipedia
          </a>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-white pt-4">Why videomac?</h2>
      <ul className="space-y-4">
        <li className="flex gap-3">
          <span className="text-[#9999ff]">✓</span>
          <span>Focused exclusively on Mac hardware and Premiere Pro.</span>
        </li>
        <li className="flex gap-3">
          <span className="text-[#9999ff]">✓</span>
          <span>Friendly community for beginners and bloggers.</span>
        </li>
        <li className="flex gap-3">
          <span className="text-[#9999ff]">✓</span>
          <span>Up-to-date hardware optimization tips for Apple Silicon.</span>
        </li>
      </ul>
    </div>
  </div>
);

const SearchPage = () => {
  const [query, setQuery] = useState('');
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="relative">
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for topics, guides, or resources..."
          className="w-full bg-zinc-900 border-2 border-zinc-800 rounded-2xl p-6 pl-16 text-xl text-white focus:outline-none focus:border-[#9999ff] transition-all"
          autoFocus
        />
        <svg className="w-8 h-8 absolute left-5 top-1/2 -translate-y-1/2 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      {query ? (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-zinc-400">Search results for "{query}"</h2>
          <div className="grid gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="glass p-6 rounded-2xl border border-zinc-800 hover:border-zinc-700 transition-colors cursor-pointer">
                <div className="text-xs text-[#9999ff] font-bold uppercase tracking-widest mb-1">Topic</div>
                <h3 className="text-lg font-bold">How to optimize Premiere Pro for {query} on Mac?</h3>
                <p className="text-zinc-500 text-sm mt-1">Discussion about performance and settings related to {query}...</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold text-zinc-500">Type something to search</h2>
        </div>
      )}
    </div>
  );
};

const App = () => {
  const [topics, setTopics] = useState(TOPICS);
  const [posts, setPosts] = useState(POSTS);
  const [showNewTopic, setShowNewTopic] = useState(false);
  const [newTopicData, setNewTopicData] = useState({ title: '', catId: 1, text: '' });
  const [isSubmittingTopic, setIsSubmittingTopic] = useState(false);

  const handleNewTopic = () => {
    if (!newTopicData.title.trim() || !newTopicData.text.trim()) return;
    setIsSubmittingTopic(true);
    
    // Simulate network request
    setTimeout(() => {
      const newTopicId = topics.length + 1;
      const newTopic = {
        id: newTopicId,
        catId: Number(newTopicData.catId),
        title: newTopicData.title,
        author: 'Anonymous',
        replies: 0,
        views: 0,
        date: 'Just now'
      };
      
      const newPost = {
        id: posts.length + 1,
        topicId: newTopicId,
        author: 'Anonymous',
        role: 'Member',
        text: newTopicData.text,
        date: 'Just now'
      };

      setTopics([newTopic, ...topics]);
      setPosts([newPost, ...posts]);
      setShowNewTopic(false);
      setNewTopicData({ title: '', catId: 1, text: '' });
      setIsSubmittingTopic(false);
    }, 1000);
  };

  const handleReply = (topicId: number, text: string) => {
    const newPost = {
      id: posts.length + 1,
      topicId,
      author: 'Anonymous',
      role: 'Member',
      text,
      date: 'Just now'
    };
    setPosts([...posts, newPost]);
    
    // Update topic reply count
    setTopics(topics.map(t => t.id === topicId ? { ...t, replies: t.replies + 1 } : t));
  };

  const openNewTopicModal = (catId?: number) => {
    if (catId) {
      setNewTopicData({ ...newTopicData, catId });
    }
    setShowNewTopic(true);
  };

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home topics={topics} onNewTopic={() => openNewTopicModal()} />} />
          <Route path="/category/:id" element={<CategoryPage topics={topics} onNewTopic={(catId) => openNewTopicModal(catId)} />} />
          <Route path="/topic/:id" element={<TopicPage topics={topics} posts={posts} onReply={(text) => {
            const id = window.location.pathname.split('/').pop();
            handleReply(Number(id), text);
          }} />} />
          <Route path="/guides" element={<GuidesPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/search" element={<SearchPage />} />
        </Routes>

        {/* New Topic Modal */}
        {showNewTopic && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="glass w-full max-w-2xl rounded-3xl p-8 border border-zinc-800 shadow-2xl animate-in zoom-in-95 duration-300">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Create New Topic</h2>
                <button onClick={() => setShowNewTopic(false)} className="p-2 hover:bg-zinc-800 rounded-full transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-1.5">Category</label>
                  <select 
                    value={newTopicData.catId}
                    onChange={(e) => setNewTopicData({ ...newTopicData, catId: Number(e.target.value) })}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-3 text-white focus:outline-none focus:border-[#9999ff] transition-colors"
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.title}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-1.5">Topic Title</label>
                  <input 
                    type="text"
                    value={newTopicData.title}
                    onChange={(e) => setNewTopicData({ ...newTopicData, title: e.target.value })}
                    placeholder="What's on your mind?"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-3 text-white focus:outline-none focus:border-[#9999ff] transition-colors"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-1.5">Message</label>
                  <textarea 
                    value={newTopicData.text}
                    onChange={(e) => setNewTopicData({ ...newTopicData, text: e.target.value })}
                    placeholder="Describe your question or share your thoughts..."
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-3 text-white focus:outline-none focus:border-[#9999ff] transition-colors min-h-[200px]"
                  ></textarea>
                </div>
                
                <div className="flex justify-end gap-3 mt-8">
                  <button 
                    onClick={() => setShowNewTopic(false)}
                    className="px-6 py-2.5 rounded-full font-bold hover:bg-zinc-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleNewTopic}
                    disabled={isSubmittingTopic || !newTopicData.title.trim() || !newTopicData.text.trim()}
                    className="bg-[#9999ff] hover:bg-[#8888ee] text-black font-bold px-8 py-2.5 rounded-full transition-all disabled:opacity-50 flex items-center gap-2"
                  >
                    {isSubmittingTopic ? (
                      <>
                        <svg className="animate-spin h-4 w-4 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                        Creating...
                      </>
                    ) : 'Create Topic'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </Layout>
    </Router>
  );
};

export default App;