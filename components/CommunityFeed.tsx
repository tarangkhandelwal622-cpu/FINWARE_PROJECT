import React, { useState, useMemo } from 'react';
import { Heart, MessageCircle, Share2, Send, User as UserIcon, MoreHorizontal, Filter, X, Sparkles } from 'lucide-react';
import { CommunityPost, User } from '../types';

interface CommunityFeedProps {
  posts: CommunityPost[];
  currentUser: User;
  onAddPost: (content: string) => void;
  t: any;
  filter: string | null;
  onClearFilter: () => void;
}

// Semantic mapping to simulate NLP/Data Science clustering
const SEMANTIC_KEYWORDS: Record<string, string[]> = {
  'transaction failure': ['upi', 'server', 'failed', 'deducted', 'stuck', 'processing', 'merchant', 'bank', 'timeout'],
  'phishing scam': ['link', 'sms', 'kyc', 'update', 'expired', 'block', 'pan', 'electricity', 'bill', 'customer care'],
  'qr code scam': ['scan', 'receive', 'qr', 'code', 'olx', 'buyer', 'selling', 'advance'],
  'suspicious app': ['install', 'apk', 'screen share', 'remote', 'access', 'loan', 'helper', 'support'],
  'card fraud': ['card', 'cvv', 'atm', 'withdrawal', 'purchase', 'international', 'limit'],
  'wrong transfer': ['wrong', 'mistake', 'number', 'digit', 'person', 'refund', 'return'],
};

const CommunityFeed: React.FC<CommunityFeedProps> = ({ posts, currentUser, onAddPost, t, filter, onClearFilter }) => {
  const [newPost, setNewPost] = useState('');
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  // Advanced Filtering Logic (Simulating Data Science/NLP)
  const filteredData = useMemo(() => {
    if (!filter) return { posts, keywords: [] };

    const filterLower = filter.toLowerCase();
    
    // 1. Identify keywords based on the category (Semantic Expansion)
    let activeKeywords = filterLower.split(' ').filter(w => w.length > 2);
    
    // Find matching semantic key
    const semanticKey = Object.keys(SEMANTIC_KEYWORDS).find(k => filterLower.includes(k) || k.includes(filterLower));
    if (semanticKey) {
      activeKeywords = [...activeKeywords, ...SEMANTIC_KEYWORDS[semanticKey]];
    }

    // 2. Score posts based on relevance
    const scoredPosts = posts.map(post => {
      let score = 0;
      const contentLower = post.content.toLowerCase();
      const tagsLower = post.tags.map(t => t.toLowerCase());

      activeKeywords.forEach(word => {
        if (contentLower.includes(word)) score += 2;
        if (tagsLower.some(t => t.includes(word))) score += 3;
      });

      return { post, score };
    });

    // 3. Filter and Sort by Score
    const relevantPosts = scoredPosts
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .map(item => item.post);

    return { posts: relevantPosts, keywords: activeKeywords };
  }, [posts, filter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.trim()) return;
    onAddPost(newPost);
    setNewPost('');
  };

  const toggleLike = (id: string) => {
    const newLiked = new Set(likedPosts);
    if (newLiked.has(id)) {
      newLiked.delete(id);
    } else {
      newLiked.add(id);
    }
    setLikedPosts(newLiked);
  };

  // Helper to highlight matched keywords
  const highlightText = (text: string, keywords: string[]) => {
    if (!keywords.length) return text;
    
    const regex = new RegExp(`(${keywords.join('|')})`, 'gi');
    const parts = text.split(regex);

    return parts.map((part, i) => 
      keywords.some(k => k.toLowerCase() === part.toLowerCase()) ? (
        <span key={i} className="bg-yellow-100 text-yellow-800 font-semibold px-0.5 rounded">
          {part}
        </span>
      ) : part
    );
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">{t.title}</h2>
        <p className="text-slate-500">{t.subtitle}</p>
      </div>

      {/* Active Filter Banner */}
      {filter && (
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-lg p-4 animate-fade-in shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
               <div className="bg-emerald-100 p-1.5 rounded-md text-emerald-700">
                 <Sparkles className="w-4 h-4" />
               </div>
               <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">AI Context Filter Active</span>
            </div>
            <button 
              onClick={onClearFilter}
              className="text-slate-400 hover:text-red-500 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex items-center justify-between">
             <div>
                <p className="text-slate-600 text-sm">{t.filterActive}</p>
                <p className="text-xl font-bold text-slate-900 capitalize leading-tight mt-0.5">{filter}</p>
             </div>
          </div>
          
          {/* Visualizing the "Data Science" aspect - showing related keywords */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {filteredData.keywords.slice(0, 6).map((k, i) => (
              <span key={i} className="text-[10px] bg-white border border-emerald-100 text-emerald-600 px-2 py-0.5 rounded-full uppercase font-medium">
                {k}
              </span>
            ))}
            {filteredData.keywords.length > 6 && (
              <span className="text-[10px] text-slate-400 px-1 self-center">+{filteredData.keywords.length - 6} more</span>
            )}
          </div>
        </div>
      )}

      {/* Post Creator */}
      {!filter && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
              <UserIcon className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <form onSubmit={handleSubmit}>
                <textarea
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  placeholder={t.placeholder}
                  className="w-full border-none focus:ring-0 resize-none text-slate-700 text-lg placeholder:text-slate-400 min-h-[100px] outline-none"
                />
                <div className="flex items-center justify-between border-t border-slate-100 pt-3 mt-2">
                  <div className="text-xs text-slate-400 font-medium">
                    {newPost.length}/280
                  </div>
                  <button
                    type="submit"
                    disabled={!newPost.trim()}
                    className="bg-emerald-600 text-white px-5 py-2 rounded-full font-semibold text-sm hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    {t.postBtn}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Feed */}
      <div className="space-y-4">
        {filteredData.posts.length > 0 ? (
          filteredData.posts.map((post) => (
            <div key={post.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:bg-slate-50/50 transition-colors animate-fade-in">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-100 to-emerald-100 flex items-center justify-center text-slate-700 font-bold shrink-0">
                  {post.user.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{post.user}</span>
                      <span className="text-slate-500 text-sm">{post.handle}</span>
                      <span className="text-slate-400 text-sm">· {post.timestamp}</span>
                    </div>
                    <button className="text-slate-400 hover:text-emerald-600">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <p className="text-slate-800 mt-2 whitespace-pre-wrap leading-relaxed">
                    {filter ? highlightText(post.content, filteredData.keywords) : post.content}
                  </p>

                  {post.tags && post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {post.tags.map((tag, idx) => (
                        <span key={idx} className="text-emerald-600 text-sm font-medium hover:underline cursor-pointer">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-4 text-slate-500 max-w-md">
                    <button className="flex items-center gap-2 group transition-colors hover:text-emerald-500">
                      <div className="p-2 rounded-full group-hover:bg-emerald-50">
                        <MessageCircle className="w-5 h-5" />
                      </div>
                      <span className="text-sm">{post.comments}</span>
                    </button>
                    
                    <button 
                      onClick={() => toggleLike(post.id)}
                      className={`flex items-center gap-2 group transition-colors ${likedPosts.has(post.id) ? 'text-red-500' : 'hover:text-red-500'}`}
                    >
                      <div className="p-2 rounded-full group-hover:bg-red-50">
                        <Heart className={`w-5 h-5 ${likedPosts.has(post.id) ? 'fill-current' : ''}`} />
                      </div>
                      <span className="text-sm">{post.likes + (likedPosts.has(post.id) ? 1 : 0)}</span>
                    </button>

                    <button className="flex items-center gap-2 group transition-colors hover:text-emerald-500">
                      <div className="p-2 rounded-full group-hover:bg-emerald-50">
                        <Share2 className="w-5 h-5" />
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
           <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-300">
              <Filter className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500 font-medium">{t.noResults}</p>
              <button onClick={onClearFilter} className="text-emerald-600 text-sm font-semibold mt-2 hover:underline">
                {t.clearFilter}
              </button>
           </div>
        )}
      </div>
    </div>
  );
};

export default CommunityFeed;