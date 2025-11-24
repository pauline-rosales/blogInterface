import React, { useState } from 'react';
import { Search, Home, Grid, BookOpen, Download, Bookmark, Settings, MessageCircle, LogOut, Bell, ChevronDown, List, Plus, Code, Heart, Briefcase, Palette, Sparkles, Star } from 'lucide-react';

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState('Tech Girl Diaries');

  const blogContent = {
    'Tech Girl Diaries': [
      {
        id: 1,
        title: "Behind the Scenes of My Senior Project",
        author: "You",
        excerpt: "Code screenshots, all the challenges I faced, and my actual thought process while building this thing. Spoiler: I cried twice and debugged for 6 hours straight at one point...",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=600&fit=crop",
        pages: "New Post",
        category: "Project Diary",
        icon: "💻"
      },
      {
        id: 2,
        title: "Explaining AI Tools to Non-Tech People (My Way)",
        author: "You",
        excerpt: "How I break down ChatGPT, Midjourney, and other AI stuff to my non-tech friends without making them fall asleep. Making it cute, funny, and actually understandable...",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=600&fit=crop",
        pages: "5 min read",
        category: "Explainers",
        icon: "🤖"
      },
      {
        id: 3,
        title: "My Girl-Coded Tech Setup",
        author: "You",
        excerpt: "Desk tour! My monitors, aesthetic keyboard, pink VS Code theme, cute stationery, and all the things that make my workspace actually fun to be in. Yes, everything is color-coordinated...",
        image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=600&fit=crop",
        pages: "Just posted",
        category: "Setup Tour",
        icon: "🌸"
      },
      {
        id: 4,
        title: "How I Stay Motivated in Hard CS Classes",
        author: "You",
        excerpt: "Real talk about algorithms classes, imposter syndrome, and the strategies that actually keep me going when I want to drop out. Plus my study playlist...",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=600&fit=crop",
        pages: "8 min read",
        category: "Student Life",
        icon: "📚"
      },
      {
        id: 5,
        title: "Managing Huge Projects With Multiple Teammates",
        author: "You",
        excerpt: "The chaos, the group chat drama, staying organized when everyone has different schedules, and somehow making it all work without losing my mind...",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=600&fit=crop",
        pages: "10 min read",
        category: "Teamwork",
        icon: "👥"
      },
      {
        id: 6,
        title: "My GitHub Glow-Up Journey",
        author: "You",
        excerpt: "Before and after of my repos going from chaotic mess to actually aesthetic and organized. Learning Git, making pretty READMEs, and finally understanding branches...",
        image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=400&h=600&fit=crop",
        pages: "6 min read",
        category: "Developer Journey",
        icon: "✨"
      }
    ],
    'Soft Girl Era': [
      {
        id: 7,
        title: "My Monthly Reset Routine",
        author: "You",
        excerpt: "How I start each month fresh: journaling prompts, cleaning my space, setting intentions, and making cute to-do lists that I'll actually follow...",
        image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=600&fit=crop",
        pages: "7 min read",
        category: "Self Care",
        icon: "🌙"
      },
      {
        id: 8,
        title: "Soft Girl Productivity (That Actually Works)",
        author: "You",
        excerpt: "Making productivity cute and sustainable. My planners, aesthetic Notion setup, study-with-me vibes, and how I stay organized without burning out...",
        image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400&h=600&fit=crop",
        pages: "5 min read",
        category: "Productivity",
        icon: "🎀"
      },
      {
        id: 9,
        title: "Moving Out Diaries: What I Wish I Knew",
        author: "You",
        excerpt: "The real tea about moving out as a college student. Budgeting, decorating on a budget, cooking for yourself, and all the adulting things nobody tells you...",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=600&fit=crop",
        pages: "12 min read",
        category: "Life Updates",
        icon: "🏠"
      },
      {
        id: 10,
        title: "How I Organize My Life as a CS Student",
        author: "You",
        excerpt: "Balancing assignments, projects, social life, self-care, and somehow finding time to eat. My systems, apps, and honest breakdowns of what works and what doesn't...",
        image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=600&fit=crop",
        pages: "9 min read",
        category: "Organization",
        icon: "📝"
      },
      {
        id: 11,
        title: "Dealing with Stress & Relationship Stuff",
        author: "You",
        excerpt: "Real conversations about navigating stress, jealousy, boundaries, and maintaining yourself while being in a relationship during college. No toxic positivity here...",
        image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=400&h=600&fit=crop",
        pages: "11 min read",
        category: "Real Talk",
        icon: "💕"
      },
      {
        id: 12,
        title: "Q&A: Your Questions Answered",
        author: "You",
        excerpt: "You asked, I'm answering! Everything from my skincare routine to how I deal with burnout to what I really think about tech industry culture...",
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=600&fit=crop",
        pages: "15 min read",
        category: "Q&A",
        icon: "💬"
      }
    ],
    'Career Glow-Up': [
      {
        id: 13,
        title: "My First Internship: The Full Story",
        author: "You",
        excerpt: "From getting the offer to my last day. What I learned, the mistakes I made, the cool projects I worked on, and whether it was actually worth the stress...",
        image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=600&fit=crop",
        pages: "14 min read",
        category: "Internship Diaries",
        icon: "💼"
      },
      {
        id: 14,
        title: "Preparing for Tech Interviews (My Way)",
        author: "You",
        excerpt: "LeetCode grind, behavioral prep, what actually helped vs what was a waste of time, and how I stayed sane through the whole process...",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=600&fit=crop",
        pages: "10 min read",
        category: "Interview Prep",
        icon: "🎯"
      },
      {
        id: 15,
        title: "Balancing School + Work + Life",
        author: "You",
        excerpt: "How I manage being a full-time student with part-time work, side projects, and actually having a social life. Spoiler: it's messy but it works...",
        image: "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=400&h=600&fit=crop",
        pages: "8 min read",
        category: "Work-Life Balance",
        icon: "⚖️"
      },
      {
        id: 16,
        title: "What I Learned From My Managers",
        author: "You",
        excerpt: "The good, the bad, and the lessons that actually stuck. How different management styles affected my work and what I'll take into my own career...",
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=600&fit=crop",
        pages: "7 min read",
        category: "Career Lessons",
        icon: "👔"
      },
      {
        id: 17,
        title: "My Project & Deadline Organization System",
        author: "You",
        excerpt: "How I track multiple projects, never miss deadlines, and stay on top of everything without constant panic. My Notion templates, calendar system, and habits...",
        image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=600&fit=crop",
        pages: "9 min read",
        category: "Productivity",
        icon: "📊"
      },
      {
        id: 18,
        title: "Group Work: The Real Tea",
        author: "You",
        excerpt: "Carrying the team, dealing with people who don't pull their weight, communication nightmares, and how to make group projects less painful...",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=600&fit=crop",
        pages: "6 min read",
        category: "Student Life",
        icon: "☕"
      }
    ],
    'Creative Studio': [
      {
        id: 19,
        title: "Building My Album Cover Generator",
        author: "You",
        excerpt: "The full project breakdown: how I built it, the tech stack, challenges I faced, and all the creative decisions that went into making something actually aesthetic...",
        image: "https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=400&h=600&fit=crop",
        pages: "12 min read",
        category: "Projects",
        icon: "🎨"
      },
      {
        id: 20,
        title: "My Aesthetic Moodboards Collection",
        author: "You",
        excerpt: "All my favorite moodboards for different vibes: coding aesthetic, soft girl, dark academia, Y2K tech, and more. Plus how I make them...",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=600&fit=crop",
        pages: "Visual",
        category: "Aesthetics",
        icon: "🌸"
      },
      {
        id: 21,
        title: "Playlists for Every Mood & Task",
        author: "You",
        excerpt: "My curated Spotify playlists: coding focus, study vibes, girl boss energy, late night debugging, and everything in between. Yes, they're organized...",
        image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=600&fit=crop",
        pages: "Listen",
        category: "Music",
        icon: "🎵"
      },
      {
        id: 22,
        title: "UI Design Inspiration Dump",
        author: "You",
        excerpt: "All the UI designs that inspire me, sites I love, color palettes I'm obsessed with, and where I find creative inspiration for my projects...",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=600&fit=crop",
        pages: "Visual",
        category: "Design",
        icon: "💫"
      },
      {
        id: 23,
        title: "AI Art I've Generated & Loved",
        author: "You",
        excerpt: "My favorite AI-generated pieces, the prompts I used, experimenting with different tools, and how I incorporate AI into my creative workflow...",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=600&fit=crop",
        pages: "Gallery",
        category: "AI Art",
        icon: "🤖"
      },
      {
        id: 24,
        title: "Cute Coding Aesthetics I Create",
        author: "You",
        excerpt: "Making code actually pretty. My VS Code themes, terminal setups, code screenshots with aesthetic backgrounds, and how I make programming visually pleasing...",
        image: "https://images.unsplash.com/photo-1550063873-ab792950096b?w=400&h=600&fit=crop",
        pages: "Visual Guide",
        category: "Coding Aesthetic",
        icon: "✨"
      }
    ]
  };

  const tabs = [
    { name: 'Tech Girl Diaries', icon: Code },
    { name: 'Soft Girl Era', icon: Heart },
    { name: 'Career Glow-Up', icon: Briefcase },
    { name: 'Creative Studio', icon: Palette }
  ];

  const currentPosts = blogContent[selectedTab] || [];

  const filteredPosts = currentPosts.filter(post => {
    return post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
           post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="flex h-screen bg-cyan-400">
      {/* Sidebar */}
      <div className="w-20 bg-white border-r-4 border-black flex flex-col items-center py-6 space-y-8" style={{boxShadow: '4px 0 0 0 #FF00FF'}}>
        <div className="text-3xl">⭐</div>
        
        <button className="flex flex-col items-center gap-1 text-xs hover:text-fuchsia-600 font-bold">
          <Home className="w-6 h-6" />
          <span>Home</span>
        </button>
        
        <button className="flex flex-col items-center gap-1 text-xs hover:text-fuchsia-600 font-bold">
          <Grid className="w-6 h-6" />
          <span>Category</span>
        </button>
        
        <button className="flex flex-col items-center gap-1 text-xs hover:text-fuchsia-600 font-bold">
          <BookOpen className="w-6 h-6" />
          <span>Archive</span>
        </button>
        
        <button className="flex flex-col items-center gap-1 text-xs hover:text-fuchsia-600 font-bold">
          <Star className="w-6 h-6" />
          <span>Featured</span>
        </button>
        
        <button className="flex flex-col items-center gap-1 text-xs hover:text-fuchsia-600 font-bold">
          <Bookmark className="w-6 h-6" />
          <span>Saved</span>
        </button>
        
        <div className="flex-1"></div>
        
        <button className="flex flex-col items-center gap-1 text-xs hover:text-fuchsia-600 font-bold">
          <Settings className="w-6 h-6" />
          <span>Settings</span>
        </button>
        
        <button className="flex flex-col items-center gap-1 text-xs hover:text-fuchsia-600 font-bold">
          <MessageCircle className="w-6 h-6" />
          <span>Contact</span>
        </button>
        
        <button className="flex flex-col items-center gap-1 text-xs hover:text-fuchsia-600 font-bold">
          <LogOut className="w-6 h-6" />
          <span>Logout</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="bg-fuchsia-500 border-b-4 border-black p-4" style={{boxShadow: '0 4px 0 0 #00FFFF'}}>
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" />
              <input
                type="text"
                placeholder="search my blog posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border-3 border-black bg-white font-bold uppercase text-sm"
                style={{boxShadow: '3px 3px 0 0 #000'}}
              />
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 border-3 border-black bg-yellow-300 flex items-center justify-center text-2xl" style={{boxShadow: '3px 3px 0 0 #000'}}>
                💖
              </div>
              <div className="text-sm">
                <div className="font-black text-white uppercase">Tech Girl Blog</div>
                <div className="text-xs font-bold text-cyan-300">CS Student ✨ Creator</div>
              </div>
              <ChevronDown className="w-5 h-5 text-white" />
              <Bell className="w-6 h-6 ml-2 text-white" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-yellow-300 border-b-4 border-black p-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-3">
              {tabs.map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.name}
                    onClick={() => setSelectedTab(tab.name)}
                    className={`px-4 py-2 font-black border-3 border-black flex items-center gap-2 uppercase text-sm ${
                      selectedTab === tab.name 
                        ? 'bg-fuchsia-500 text-white' 
                        : 'bg-white text-black hover:bg-cyan-300'
                    }`}
                    style={{boxShadow: '3px 3px 0 0 #000'}}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.name}
                  </button>
                );
              })}
            </div>
            <button className="px-4 py-2 bg-lime-400 text-black font-black border-3 border-black hover:bg-lime-300 flex items-center gap-2 uppercase text-sm" style={{boxShadow: '3px 3px 0 0 #000'}}>
              <Plus className="w-4 h-4" />
              New Post
            </button>
          </div>
        </div>

        {/* Posts Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl">
            {filteredPosts.map(post => (
              <div key={post.id} className="bg-white border-4 border-black" style={{boxShadow: '6px 6px 0 0 #000'}}>
                <div className="flex gap-4 p-4">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-24 h-36 object-cover border-3 border-black"
                    style={{boxShadow: '3px 3px 0 0 #FF00FF'}}
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="text-2xl mb-1">{post.icon}</div>
                        <h3 className="font-black text-base leading-tight mb-1 uppercase">{post.title}</h3>
                        <p className="text-xs font-bold text-fuchsia-600 mb-1 uppercase">{post.category}</p>
                      </div>
                      <button className="p-1">
                        <Bookmark className="w-5 h-5" />
                      </button>
                    </div>
                    <p className="text-xs text-gray-700 leading-relaxed mb-2 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <p className="text-xs font-black text-cyan-600 uppercase">{post.pages}</p>
                  </div>
                </div>
                <button className="w-full py-3 bg-fuchsia-500 text-white font-black border-t-4 border-black hover:bg-fuchsia-600 uppercase tracking-wide">
                  Read Post
                </button>
                <div className="flex border-t-4 border-black">
                  <button className="flex-1 flex items-center justify-center gap-2 py-2 border-r-4 border-black hover:bg-yellow-200 font-bold">
                    <Heart className="w-4 h-4" />
                    <span className="text-sm uppercase">Like</span>
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-yellow-200 font-bold">
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-sm uppercase">Comment</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-black text-xl font-black uppercase">No posts found!</p>
              <p className="text-black text-sm font-bold mt-2">Try a different search! 💕</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}