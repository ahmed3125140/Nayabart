
import React from 'react';
import { BLOG_POSTS } from '../constants';

const BlogSection: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-32">
      <div className="mb-20">
        <h2 className="text-5xl font-serif font-bold mb-6 text-white">The Grimoire</h2>
        <p className="text-slate-400 max-w-xl italic font-light">Cursive thoughts and ink-stained observations from the sanctum.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-16">
        {BLOG_POSTS.map((post) => (
          <article key={post.id} className="group cursor-pointer">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] mb-8 bg-slate-800 shadow-2xl border border-white/5">
              <img 
                src={post.coverImage} 
                alt={post.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
              <div className="absolute top-6 left-6">
                <span className="glass px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-amber-400 shadow-lg border border-white/10">
                  Lore
                </span>
              </div>
            </div>
            <div className="space-y-6">
              <span className="text-[10px] font-bold text-slate-500 tracking-[0.3em] uppercase">{post.date}</span>
              <h3 className="text-4xl font-serif font-bold text-white group-hover:text-amber-400 transition-colors leading-tight">
                {post.title}
              </h3>
              <p className="text-slate-400 leading-relaxed text-lg font-light line-clamp-2 italic">
                {post.excerpt}
              </p>
              <button className="flex items-center gap-3 text-amber-200 font-black text-[10px] uppercase tracking-[0.3em] group-hover:translate-x-4 transition-transform">
                Unravel Thread
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default BlogSection;
