import { useState } from "react";
import { Search, Star } from "lucide-react";

// Schedule data - organized by time slots
const timeSlots = [
  { 
    time: "10:00–10:30am",
    wednesday: {
      title: "Keynote",
      speakers: "Tom Occhino and Christopher Chedeau",
      videoId: "KVZ-P-ZI6W4"
    },
    thursday: {
      title: "React Native",
      speakers: "Christopher Chedeau",
      videoId: "7rDsRXj9-cU"
    }
  },
  { 
    time: "10:30–11:00am",
    wednesday: {
      title: "Tweak your page in real time, without leaving the comfort of your editor",
      speakers: "Brenton Simpson",
      videoId: "yaymfLj5tjA"
    },
    thursday: {
      title: "The complementarity of React and Web Components",
      speakers: "Andrew Rota",
      videoId: "g0TD0efcwVg"
    }
  },
  { 
    time: "11:00–11:30am",
    wednesday: { title: "Break", isBreak: true },
    thursday: { title: "Break", isBreak: true }
  },
  { 
    time: "11:30–12:00pm",
    wednesday: {
      title: "Unlocking the structure of your React applications with the AST",
      speakers: "Gurdas Nijor",
      videoId: "OZGgVxFxSIs"
    },
    thursday: {
      title: "Immutable Data and React",
      speakers: "Lee Byron",
      videoId: "I7IdS-PbEgI"
    }
  },
  { 
    time: "12:00–12:30pm",
    wednesday: {
      title: "Data fetching for React applications at Facebook",
      speakers: "Daniel Schafer and Jing Chen",
      videoId: "9sc8Pyc51uU"
    },
    thursday: {
      title: "Beyond the DOM: How Netflix plans to enhance your television experience",
      speakers: "Jafar Husain",
      videoId: "eNC0mRYGWgc"
    }
  },
  { 
    time: "12:30–2:00pm",
    wednesday: { title: "Lunch", isBreak: true },
    thursday: { title: "Lunch", isBreak: true }
  },
  { 
    time: "2:00–2:30pm",
    wednesday: {
      title: "Communicating with channels",
      speakers: "James Long",
      videoId: "W2DgDNQZOwo"
    },
    thursday: {
      title: "Scalable Data Visualization",
      speakers: "Zach Nation",
      videoId: "2ii1lEkIv1s"
    }
  },
  { 
    time: "2:30–3:00pm",
    wednesday: {
      title: "react-router increases your productivity",
      speakers: "Michael Jackson",
      videoId: "XZfvW1a8Xac"
    },
    thursday: {
      title: "Refracting React",
      speakers: "David Nolen",
      videoId: "5hGHdETNteE"
    }
  },
  { 
    time: "3:00–3:30pm",
    wednesday: { title: "Break", isBreak: true },
    thursday: { title: "Break", isBreak: true }
  },
  { 
    time: "3:30–4:00pm",
    wednesday: {
      title: "Full Stack Flux (was: The future of JavaScript layout systems)",
      speakers: "Pete Hunt",
      videoId: "KtmjkCuV-EU"
    },
    thursday: {
      title: "Flux Panel",
      speakers: "Bill Fisher",
      videoId: "LTj4O7WJJ98"
    }
  },
  { 
    time: "4:00–4:30pm",
    wednesday: {
      title: "Making your app fast with high-performance components",
      speakers: "Jason Bonta",
      videoId: "KYzlpRvWZ6c"
    },
    thursday: {
      title: "Codecademy's approach to component communication",
      speakers: "Bonnie Eisenman",
      videoId: "ZM6wXoFTY3o"
    }
  },
  { 
    time: "4:30–5:00pm",
    wednesday: { title: "Break", isBreak: true },
    thursday: { title: "Break", isBreak: true }
  },
  { 
    time: "5:00–5:30pm",
    wednesday: {
      title: "Format data and strings in any language with FormatJS and react-intl",
      speakers: "Eric Ferraiuolo",
      videoId: "Sla-DkvmIHY"
    },
    thursday: {
      title: "Static typing with Flow and TypeScript",
      speakers: "James Brantly",
      videoId: "9PTa9-PPVAc"
    }
  },
  { 
    time: "5:30–6:00pm",
    wednesday: {
      title: "Hype!",
      speakers: "Ryan Florence",
      videoId: "z5e7kWSHWTg"
    },
    thursday: {
      title: "Q&A with the team",
      speakers: "",
      videoId: "EPpkboSKvPI"
    }
  }
];

const allVideos = [
  // Day 1
  { videoId: "KVZ-P-ZI6W4", title: "Keynote", speakers: "Tom Occhino and Christopher Chedeau", time: "Wednesday, 10:00–10:30am" },
  { videoId: "yaymfLj5tjA", title: "Tweak your page in real time, without leaving the comfort of your editor", speakers: "Brenton Simpson", time: "Wednesday, 10:30–11:00am" },
  { videoId: "OZGgVxFxSIs", title: "Unlocking the structure of your React applications with the AST", speakers: "Gurdas Nijor", time: "Wednesday, 11:30–12:00pm" },
  { videoId: "9sc8Pyc51uU", title: "Data fetching for React applications at Facebook", speakers: "Daniel Schafer and Jing Chen", time: "Wednesday, 12:00–12:30pm" },
  { videoId: "W2DgDNQZOwo", title: "Communicating with channels", speakers: "James Long", time: "Wednesday, 2:00–2:30pm" },
  { videoId: "XZfvW1a8Xac", title: "react-router increases your productivity", speakers: "Michael Jackson", time: "Wednesday, 2:30–3:00pm" },
  { videoId: "KtmjkCuV-EU", title: "Full Stack Flux", speakers: "Pete Hunt", time: "Wednesday, 3:30–4:00pm" },
  { videoId: "KYzlpRvWZ6c", title: "Making your app fast with high-performance components", speakers: "Jason Bonta", time: "Wednesday, 4:00–4:30pm" },
  { videoId: "Sla-DkvmIHY", title: "Format data and strings in any language with FormatJS and react-intl", speakers: "Eric Ferraiuolo", time: "Wednesday, 5:00–5:30pm" },
  { videoId: "z5e7kWSHWTg", title: "Hype!", speakers: "Ryan Florence", time: "Wednesday, 5:30–6:00pm" },
  // Day 2
  { videoId: "7rDsRXj9-cU", title: "React Native", speakers: "Christopher Chedeau", time: "Thursday, 10:00–10:30am" },
  { videoId: "g0TD0efcwVg", title: "The complementarity of React and Web Components", speakers: "Andrew Rota", time: "Thursday, 10:30–11:00am" },
  { videoId: "I7IdS-PbEgI", title: "Immutable Data and React", speakers: "Lee Byron", time: "Thursday, 11:30–12:00pm" },
  { videoId: "eNC0mRYGWgc", title: "Beyond the DOM: How Netflix plans to enhance your television experience", speakers: "Jafar Husain", time: "Thursday, 12:00–12:30pm" },
  { videoId: "2ii1lEkIv1s", title: "Scalable Data Visualization", speakers: "Zach Nation", time: "Thursday, 2:00–2:30pm" },
  { videoId: "5hGHdETNteE", title: "Refracting React", speakers: "David Nolen", time: "Thursday, 2:30–3:00pm" },
  { videoId: "LTj4O7WJJ98", title: "Flux Panel", speakers: "Bill Fisher", time: "Thursday, 3:30–4:00pm" },
  { videoId: "ZM6wXoFTY3o", title: "Codecademy's approach to component communication", speakers: "Bonnie Eisenman", time: "Thursday, 4:00–4:30pm" },
  { videoId: "9PTa9-PPVAc", title: "Static typing with Flow and TypeScript", speakers: "James Brantly", time: "Thursday, 5:00–5:30pm" },
  { videoId: "EPpkboSKvPI", title: "Q&A with the team", speakers: "", time: "Thursday, 5:30–6:00pm" }
];

export function ScheduleVideos() {
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const toggleFavorite = (sessionId: string) => {
    setFavorites(prev => {
      const newSet = new Set(prev);
      if (newSet.has(sessionId)) {
        newSet.delete(sessionId);
      } else {
        newSet.add(sessionId);
      }
      return newSet;
    });
  };

  const filteredTimeSlots = timeSlots.filter(slot => {
    if (slot.wednesday?.isBreak && slot.thursday?.isBreak) return true;
    
    const matchesWed = slot.wednesday && !slot.wednesday.isBreak && (
      slot.wednesday.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (slot.wednesday.speakers && slot.wednesday.speakers.toLowerCase().includes(searchQuery.toLowerCase()))
    );
    
    const matchesThu = slot.thursday && !slot.thursday.isBreak && (
      slot.thursday.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (slot.thursday.speakers && slot.thursday.speakers.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return !searchQuery || matchesWed || matchesThu;
  });

  const filteredVideos = allVideos.filter(video =>
    video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    video.speakers.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-3">Schedule</h1>
          <p className="text-lg text-indigo-50">JANUARY 28 & 29 — FACEBOOK HQ, CA</p>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white border-b border-neutral-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto py-4 px-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder="Search sessions or speakers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-neutral-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Schedule Table */}
      <div className="max-w-7xl mx-auto py-8 px-6">
        <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm">
          {/* Table Header */}
          <div className="grid grid-cols-[140px_1fr_1fr] border-b border-neutral-200 bg-neutral-50">
            <div className="px-4 py-4 font-semibold text-neutral-900 text-sm">TIME</div>
            <div className="px-4 py-4 font-semibold text-neutral-900 border-l border-neutral-200">
              WEDNESDAY
            </div>
            <div className="px-4 py-4 font-semibold text-neutral-900 border-l border-neutral-200">
              THURSDAY
            </div>
          </div>

          {/* Table Body */}
          <div>
            {filteredTimeSlots.map((slot, index) => {
              const isBreakRow = slot.wednesday?.isBreak && slot.thursday?.isBreak;
              
              return (
                <div
                  key={index}
                  className={`grid grid-cols-[140px_1fr_1fr] border-b border-neutral-200 last:border-b-0 ${
                    isBreakRow ? 'bg-neutral-50' : 'hover:bg-purple-50/30 transition-colors'
                  }`}
                >
                  {/* Time Column */}
                  <div className="px-4 py-3 text-sm font-medium text-neutral-600 border-r border-neutral-200 flex items-start">
                    {slot.time}
                  </div>

                  {/* Wednesday Column */}
                  <div className="px-4 py-3 border-r border-neutral-200">
                    {slot.wednesday?.isBreak ? (
                      <div className="text-sm text-neutral-500 italic">{slot.wednesday.title}</div>
                    ) : slot.wednesday ? (
                      <div className="flex items-start gap-2">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-neutral-900 text-sm leading-snug mb-1">
                            {slot.wednesday.title}
                          </h3>
                          {slot.wednesday.speakers && (
                            <p className="text-xs text-neutral-600">{slot.wednesday.speakers}</p>
                          )}
                          {slot.wednesday.videoId && (
                            <a
                              href={`https://youtube.com/watch?v=${slot.wednesday.videoId}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs text-purple-600 hover:text-purple-700 mt-1"
                            >
                              <span>Watch on YouTube</span>
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                                <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
                              </svg>
                            </a>
                          )}
                        </div>
                        <button
                          onClick={() => toggleFavorite(`wed-${index}`)}
                          className="p-1 hover:bg-neutral-100 rounded transition-colors flex-shrink-0"
                        >
                          <Star
                            className={`w-4 h-4 ${
                              favorites.has(`wed-${index}`)
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-neutral-300"
                            }`}
                          />
                        </button>
                      </div>
                    ) : null}
                  </div>

                  {/* Thursday Column */}
                  <div className="px-4 py-3">
                    {slot.thursday?.isBreak ? (
                      <div className="text-sm text-neutral-500 italic">{slot.thursday.title}</div>
                    ) : slot.thursday ? (
                      <div className="flex items-start gap-2">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-neutral-900 text-sm leading-snug mb-1">
                            {slot.thursday.title}
                          </h3>
                          {slot.thursday.speakers && (
                            <p className="text-xs text-neutral-600">{slot.thursday.speakers}</p>
                          )}
                          {slot.thursday.videoId && (
                            <a
                              href={`https://youtube.com/watch?v=${slot.thursday.videoId}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs text-purple-600 hover:text-purple-700 mt-1"
                            >
                              <span>Watch on YouTube</span>
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                                <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
                              </svg>
                            </a>
                          )}
                        </div>
                        <button
                          onClick={() => toggleFavorite(`thu-${index}`)}
                          className="p-1 hover:bg-neutral-100 rounded transition-colors flex-shrink-0"
                        >
                          <Star
                            className={`w-4 h-4 ${
                              favorites.has(`thu-${index}`)
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-neutral-300"
                            }`}
                          />
                        </button>
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Videos Section */}
      <div className="bg-neutral-100 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-neutral-900 mb-2">Day 1</h2>
          <p className="text-neutral-600 mb-8">Wednesday, January 28</p>
          
          <div className="space-y-12">
            {/* Keynote */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop"
                  alt="Tom Occhino"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop"
                  alt="Christopher Chedeau"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900">Keynote</h3>
                  <p className="text-sm text-neutral-600">by Tom Occhino and Christopher Chedeau</p>
                  <p className="text-xs text-neutral-500">Wednesday, 10:00–10:30am</p>
                </div>
              </div>
              
              <div className="aspect-video bg-neutral-900 rounded-xl overflow-hidden mb-4">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/KVZ-P-ZI6W4"
                  title="Keynote"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              
              <p className="text-neutral-700 leading-relaxed">
                Tom and Christopher open the conference with a look at the state of React, discussing the philosophy behind the library and what's coming next for the React ecosystem.
              </p>
            </div>

            {/* Tweak your page */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop"
                  alt="Brenton Simpson"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900">Tweak your page in real time, without leaving the comfort of your editor</h3>
                  <p className="text-sm text-neutral-600">by Brenton Simpson</p>
                  <p className="text-xs text-neutral-500">Wednesday, 10:30–11:00am</p>
                </div>
              </div>
              
              <div className="aspect-video bg-neutral-900 rounded-xl overflow-hidden mb-4">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/yaymfLj5tjA"
                  title="Tweak your page in real time"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              
              <p className="text-neutral-700 leading-relaxed">
                Dev Tools are awesome! They let you experiment with the design and structure of your page by providing instant feedback. Unfortunately, each browser and devtool has its own set that doesn't work with any other's (without some experimental sorcery). Even then, you often have to leave behind comforts like JSX and Sass to work in his host-metal world of Web Inspector. In this talk, you'll learn how to bring all that instant-feedback magic into your favorite editor, where the key bindings are at your will and your favorite transpilers are at your call. Make changes to your .js/jsx file and watch them instantly appear in your page. Tweak values in your .scss and see how it really looks. Organize your codebase into modules for development, but minify and inline them for production, all without touching a Gruntfile.
              </p>
            </div>

            {/* Unlocking the structure */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=80&h=80&fit=crop"
                  alt="Gurdas Nijor"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900">Unlocking the structure of your React applications with the AST</h3>
                  <p className="text-sm text-neutral-600">by Gurdas Nijor</p>
                  <p className="text-xs text-neutral-500">Wednesday, 11:30–12:00pm</p>
                </div>
              </div>
              
              <div className="aspect-video bg-neutral-900 rounded-xl overflow-hidden mb-4">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/OZGgVxFxSIs"
                  title="Unlocking the structure with AST"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              
              <p className="text-neutral-700 leading-relaxed">
                Lisp programmers have long-advocated the power of the concept of "code as data" for decades. Having a structured representation of your code allows for an untold number of new applications that go far beyond what can be achieved by treating code as just a sequence of characters. Esprima, a parser for Javascript pushes your development way far in that direction by allowing you access to an AST (abstract syntax tree) representation of your code. In combination with the power of React, your application is no longer a black box, but instead a sequence of declarative transformations for both rendering and event-handling. In this talk I'll demonstrate how to implement refactoring and metaprogramming tools on React that take advantage of the React AST to enable powerful features like application-level live-reload and declarative testing.
              </p>
            </div>

            {/* Data fetching */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop"
                  alt="Daniel Schafer"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop"
                  alt="Jing Chen"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900">Data fetching for React applications at Facebook</h3>
                  <p className="text-sm text-neutral-600">by Daniel Schafer and Jing Chen</p>
                  <p className="text-xs text-neutral-500">Wednesday, 12:00–12:30pm</p>
                </div>
              </div>
              
              <div className="aspect-video bg-neutral-900 rounded-xl overflow-hidden mb-4">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/9sc8Pyc51uU"
                  title="Data fetching at Facebook"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              
              <p className="text-neutral-700 leading-relaxed">
                Relay is Facebook's new framework for building data-driven React applications. In this talk, we'll explore how Relay allows developers to declare their data dependencies up front and how GraphQL enables this pattern. We'll discuss how this approach eliminates many of the challenges of building complex applications and how it makes reasoning about data easier than ever before.
              </p>
            </div>

            {/* Communicating with channels */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop"
                  alt="James Long"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900">Communicating with channels</h3>
                  <p className="text-sm text-neutral-600">by James Long</p>
                  <p className="text-xs text-neutral-500">Wednesday, 2:00–2:30pm</p>
                </div>
              </div>
              
              <div className="aspect-video bg-neutral-900 rounded-xl overflow-hidden mb-4">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/W2DgDNQZOwo"
                  title="Communicating with channels"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              
              <p className="text-neutral-700 leading-relaxed">
                CSP (Communicating Sequential Processes) is a powerful technique for coordinating concurrent processes. In JavaScript, we can use generators and channels to implement CSP-style programming. This talk explores how to apply these concepts to React applications for cleaner async code and better control flow.
              </p>
            </div>

            {/* react-router */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop"
                  alt="Michael Jackson"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900">react-router increases your productivity</h3>
                  <p className="text-sm text-neutral-600">by Michael Jackson</p>
                  <p className="text-xs text-neutral-500">Wednesday, 2:30–3:00pm</p>
                </div>
              </div>
              
              <div className="aspect-video bg-neutral-900 rounded-xl overflow-hidden mb-4">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/XZfvW1a8Xac"
                  title="react-router increases productivity"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              
              <p className="text-neutral-700 leading-relaxed">
                Routing is an essential part of every web application. React Router is a complete routing library for React that keeps your UI in sync with the URL. This talk covers the fundamentals of client-side routing and demonstrates how React Router's declarative API makes building complex navigation intuitive and straightforward.
              </p>
            </div>

            {/* Full Stack Flux */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop"
                  alt="Pete Hunt"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900">Full Stack Flux</h3>
                  <p className="text-sm text-neutral-600">by Pete Hunt</p>
                  <p className="text-xs text-neutral-500">Wednesday, 3:30–4:00pm</p>
                </div>
              </div>
              
              <div className="aspect-video bg-neutral-900 rounded-xl overflow-hidden mb-4">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/KtmjkCuV-EU"
                  title="Full Stack Flux"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              
              <p className="text-neutral-700 leading-relaxed">
                Pete explores how Flux principles can be applied beyond the client to create full-stack applications. Learn how to use the same unidirectional data flow patterns on both client and server for more predictable and maintainable code.
              </p>
            </div>

            {/* Making your app fast */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=80&h=80&fit=crop"
                  alt="Jason Bonta"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900">Making your app fast with high-performance components</h3>
                  <p className="text-sm text-neutral-600">by Jason Bonta</p>
                  <p className="text-xs text-neutral-500">Wednesday, 4:00–4:30pm</p>
                </div>
              </div>
              
              <div className="aspect-video bg-neutral-900 rounded-xl overflow-hidden mb-4">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/KYzlpRvWZ6c"
                  title="Making your app fast"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              
              <p className="text-neutral-700 leading-relaxed">
                Performance is crucial for a great user experience. This talk covers React performance optimization techniques, including shouldComponentUpdate, PureComponent patterns, and strategies for building high-performance React applications that feel fast and responsive.
              </p>
            </div>

            {/* FormatJS */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop"
                  alt="Eric Ferraiuolo"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900">Format data and strings in any language with FormatJS and react-intl</h3>
                  <p className="text-sm text-neutral-600">by Eric Ferraiuolo</p>
                  <p className="text-xs text-neutral-500">Wednesday, 5:00–5:30pm</p>
                </div>
              </div>
              
              <div className="aspect-video bg-neutral-900 rounded-xl overflow-hidden mb-4">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/Sla-DkvmIHY"
                  title="FormatJS and react-intl"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              
              <p className="text-neutral-700 leading-relaxed">
                Building international applications requires more than just translating strings. This talk introduces FormatJS and react-intl, a powerful internationalization framework that handles number formatting, date formatting, pluralization, and string translation in a way that feels natural for React developers.
              </p>
            </div>

            {/* Hype! */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop"
                  alt="Ryan Florence"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900">Hype!</h3>
                  <p className="text-sm text-neutral-600">by Ryan Florence</p>
                  <p className="text-xs text-neutral-500">Wednesday, 5:30–6:00pm</p>
                </div>
              </div>
              
              <div className="aspect-video bg-neutral-900 rounded-xl overflow-hidden mb-4">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/z5e7kWSHWTg"
                  title="Hype!"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              
              <p className="text-neutral-700 leading-relaxed">
                Ryan brings the energy with a high-octane exploration of what makes React exciting and why the community is so passionate about it. A fun and inspiring talk to close out the first day.
              </p>
            </div>
          </div>

          {/* Day 2 */}
          <h2 className="text-3xl font-bold text-neutral-900 mb-2 mt-16">Day 2</h2>
          <p className="text-neutral-600 mb-8">Thursday, January 29</p>
          
          <div className="space-y-12">
            {/* React Native */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop"
                  alt="Christopher Chedeau"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900">React Native</h3>
                  <p className="text-sm text-neutral-600">by Christopher Chedeau</p>
                  <p className="text-xs text-neutral-500">Thursday, 10:00–10:30am</p>
                </div>
              </div>
              
              <div className="aspect-video bg-neutral-900 rounded-xl overflow-hidden mb-4">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/7rDsRXj9-cU"
                  title="React Native"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              
              <p className="text-neutral-700 leading-relaxed">
                The announcement that changed mobile development forever. Christopher introduces React Native, demonstrating how React's component model can be used to build truly native mobile applications for iOS and Android using JavaScript and React.
              </p>
            </div>

            {/* React + Web Components */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop"
                  alt="Andrew Rota"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900">The complementarity of React and Web Components</h3>
                  <p className="text-sm text-neutral-600">by Andrew Rota</p>
                  <p className="text-xs text-neutral-500">Thursday, 10:30–11:00am</p>
                </div>
              </div>
              
              <div className="aspect-video bg-neutral-900 rounded-xl overflow-hidden mb-4">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/g0TD0efcwVg"
                  title="React and Web Components"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              
              <p className="text-neutral-700 leading-relaxed">
                Web Components and React are often seen as competing technologies, but they can actually work together beautifully. This talk explores how to leverage both technologies, when to use each, and how they complement each other in building modern web applications.
              </p>
            </div>

            {/* Immutable Data */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop"
                  alt="Lee Byron"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900">Immutable Data and React</h3>
                  <p className="text-sm text-neutral-600">by Lee Byron</p>
                  <p className="text-xs text-neutral-500">Thursday, 11:30–12:00pm</p>
                </div>
              </div>
              
              <div className="aspect-video bg-neutral-900 rounded-xl overflow-hidden mb-4">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/I7IdS-PbEgI"
                  title="Immutable Data and React"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              
              <p className="text-neutral-700 leading-relaxed">
                Lee introduces Immutable.js and explains how immutable data structures can dramatically improve React application performance and simplify state management. Learn about the benefits of immutability and how to integrate it into your React workflow.
              </p>
            </div>

            {/* Beyond the DOM */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=80&h=80&fit=crop"
                  alt="Jafar Husain"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900">Beyond the DOM: How Netflix plans to enhance your television experience</h3>
                  <p className="text-sm text-neutral-600">by Jafar Husain</p>
                  <p className="text-xs text-neutral-500">Thursday, 12:00–12:30pm</p>
                </div>
              </div>
              
              <div className="aspect-video bg-neutral-900 rounded-xl overflow-hidden mb-4">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/eNC0mRYGWgc"
                  title="Beyond the DOM"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              
              <p className="text-neutral-700 leading-relaxed">
                Netflix's experience building high-performance TV interfaces with React. Jafar discusses the challenges of rendering on low-powered devices, how React's architecture helps, and Netflix's approach to building smooth TV experiences.
              </p>
            </div>

            {/* Scalable Data Visualization */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop"
                  alt="Zach Nation"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900">Scalable Data Visualization</h3>
                  <p className="text-sm text-neutral-600">by Zach Nation</p>
                  <p className="text-xs text-neutral-500">Thursday, 2:00–2:30pm</p>
                </div>
              </div>
              
              <div className="aspect-video bg-neutral-900 rounded-xl overflow-hidden mb-4">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/2ii1lEkIv1s"
                  title="Scalable Data Visualization"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              
              <p className="text-neutral-700 leading-relaxed">
                Building interactive data visualizations with React and D3. This talk demonstrates techniques for creating performant, scalable visualizations that leverage React's component model while taking advantage of D3's powerful data manipulation capabilities.
              </p>
            </div>

            {/* Refracting React */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop"
                  alt="David Nolen"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900">Refracting React</h3>
                  <p className="text-sm text-neutral-600">by David Nolen</p>
                  <p className="text-xs text-neutral-500">Thursday, 2:30–3:00pm</p>
                </div>
              </div>
              
              <div className="aspect-video bg-neutral-900 rounded-xl overflow-hidden mb-4">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/5hGHdETNteE"
                  title="Refracting React"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              
              <p className="text-neutral-700 leading-relaxed">
                David explores Om, a ClojureScript interface to React, and demonstrates how functional programming concepts from the Lisp family of languages can enhance React development. See how immutability and functional principles lead to simpler, more maintainable applications.
              </p>
            </div>

            {/* Flux Panel */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop"
                  alt="Bill Fisher"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900">Flux Panel</h3>
                  <p className="text-sm text-neutral-600">by Bill Fisher</p>
                  <p className="text-xs text-neutral-500">Thursday, 3:30–4:00pm</p>
                </div>
              </div>
              
              <div className="aspect-video bg-neutral-900 rounded-xl overflow-hidden mb-4">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/LTj4O7WJJ98"
                  title="Flux Panel"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              
              <p className="text-neutral-700 leading-relaxed">
                A panel discussion about Flux, the application architecture for building scalable React applications. Bill Fisher moderates a conversation about different Flux implementations, best practices, and the future of state management in React.
              </p>
            </div>

            {/* Codecademy's approach */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop"
                  alt="Bonnie Eisenman"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900">Codecademy's approach to component communication</h3>
                  <p className="text-sm text-neutral-600">by Bonnie Eisenman</p>
                  <p className="text-xs text-neutral-500">Thursday, 4:00–4:30pm</p>
                </div>
              </div>
              
              <div className="aspect-video bg-neutral-900 rounded-xl overflow-hidden mb-4">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/ZM6wXoFTY3o"
                  title="Codecademy's approach"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              
              <p className="text-neutral-700 leading-relaxed">
                How Codecademy structures component communication in their large-scale React application. Bonnie shares lessons learned, patterns that work, and approaches for managing complex component interactions in a production environment.
              </p>
            </div>

            {/* Static typing */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop"
                  alt="James Brantly"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900">Static typing with Flow and TypeScript</h3>
                  <p className="text-sm text-neutral-600">by James Brantly</p>
                  <p className="text-xs text-neutral-500">Thursday, 5:00–5:30pm</p>
                </div>
              </div>
              
              <div className="aspect-video bg-neutral-900 rounded-xl overflow-hidden mb-4">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/9PTa9-PPVAc"
                  title="Static typing with Flow and TypeScript"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              
              <p className="text-neutral-700 leading-relaxed">
                An introduction to static type checking for JavaScript with Flow and TypeScript. Learn how type systems can catch bugs before runtime, improve code quality, and enhance the developer experience when building React applications.
              </p>
            </div>

            {/* Q&A */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900">Q&A with the team</h3>
                  <p className="text-xs text-neutral-500">Thursday, 5:30–6:00pm</p>
                </div>
              </div>
              
              <div className="aspect-video bg-neutral-900 rounded-xl overflow-hidden mb-4">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/EPpkboSKvPI"
                  title="Q&A with the team"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              
              <p className="text-neutral-700 leading-relaxed">
                The React core team answers questions from the conference attendees, covering everything from technical details to the future roadmap of React. A great opportunity to hear directly from the people building React.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}