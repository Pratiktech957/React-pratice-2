import { useEffect, useState } from "react";
import { 
  Menu, X, Bot, ChevronDown, Search, User, Sun, Moon, 
  Sparkles, Zap, Code, Palette, Cpu, MessageSquare, LogOut, Settings,
  Home, BookOpen, Briefcase, Mail
} from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const [servicesOpen, setServicesOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('light-mode');
  };

  const navItems = [
    { name: "Home", icon: Home },
    { name: "About", icon: User },
    { name: "Skills", icon: Cpu },
    { name: "Projects", icon: Briefcase },
    { name: "Contact", icon: Mail }
  ];

  const services = [
    { name: "Web Development", icon: Code, color: "cyan" },
    { name: "UI/UX Design", icon: Palette, color: "purple" },
    { name: "AI Integration", icon: Bot, color: "green" },
    { name: "Consulting", icon: Zap, color: "yellow" }
  ];

  return (
    <div className={darkMode ? 'dark' : 'light'}>
      {/* Background */}
      <div className="fixed inset-0 bg-slate-950 dark:bg-slate-950 light:bg-gray-50 transition-colors duration-700 pointer-events-none -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5"></div>
      </div>

      <nav
        className={`
          fixed top-0 left-0 w-full z-50 
          transition-all duration-500 ease-out
          ${scrolled ? "py-3" : "py-6"}
        `}
      >
        <div
          className={`
            max-w-7xl mx-auto px-6
            rounded-2xl backdrop-blur-xl
            transition-all duration-500
            ${darkMode 
              ? 'bg-slate-900/70 border border-cyan-500/20 shadow-[0_8px_32px_rgba(0,255,255,0.1)]' 
              : 'bg-white/70 border border-gray-300 shadow-[0_8px_32px_rgba(0,0,0,0.08)]'
            }
            ${scrolled ? 'shadow-lg' : ''}
          `}
        >
          <div className="flex justify-between items-center">
            {/* LOGO */}
            <div className="relative group cursor-pointer py-3">
              <h1 className={`text-2xl md:text-3xl font-bold tracking-tight transition-all duration-300 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                <span className={`${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>P</span>
                ratik
                <span className={`${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>Tech</span>
              </h1>
            </div>

            {/* Desktop Nav */}
            <ul className="hidden lg:flex items-center gap-2">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeSection === item.name;
                
                return (
                  <li key={index}>
                    <button
                      onClick={() => setActiveSection(item.name)}
                      className={`
                        relative px-4 py-2 rounded-xl
                        flex items-center gap-2
                        transition-all duration-300 ease-out
                        ${isActive 
                          ? darkMode
                            ? 'text-cyan-400 bg-cyan-500/10' 
                            : 'text-cyan-600 bg-cyan-50'
                          : darkMode
                            ? 'text-gray-300 hover:text-cyan-400 hover:bg-white/5'
                            : 'text-gray-600 hover:text-cyan-600 hover:bg-gray-100'
                        }
                      `}
                    >
                      <Icon size={18} />
                      <span className="font-medium text-sm">{item.name}</span>
                      
                      {isActive && (
                        <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${
                          darkMode ? 'bg-cyan-400' : 'bg-cyan-600'
                        }`}></div>
                      )}
                    </button>
                  </li>
                );
              })}

              {/* Services Dropdown */}
              <li className="relative">
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className={`
                    px-4 py-2 rounded-xl flex items-center gap-2
                    transition-all duration-300
                    ${darkMode
                      ? 'text-gray-300 hover:text-cyan-400 hover:bg-white/5'
                      : 'text-gray-600 hover:text-cyan-600 hover:bg-gray-100'
                    }
                  `}
                >
                  <Sparkles size={18} />
                  <span className="font-medium text-sm">Services</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {servicesOpen && (
                  <div className={`
                    absolute top-full mt-3 left-0 w-64 rounded-2xl backdrop-blur-xl overflow-hidden
                    transition-all duration-300 ease-out
                    ${darkMode
                      ? 'bg-slate-900/95 border border-cyan-500/20 shadow-[0_8px_32px_rgba(0,255,255,0.15)]'
                      : 'bg-white/95 border border-gray-200 shadow-[0_8px_32px_rgba(0,0,0,0.1)]'
                    }
                  `}>
                    {services.map((service, idx) => {
                      const Icon = service.icon;
                      return (
                        <div
                          key={idx}
                          className={`
                            px-5 py-3 cursor-pointer
                            transition-all duration-200
                            border-b last:border-0
                            ${darkMode
                              ? 'border-cyan-500/10 hover:bg-cyan-500/10'
                              : 'border-gray-100 hover:bg-cyan-50'
                            }
                          `}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${
                              darkMode ? 'bg-cyan-500/10' : 'bg-cyan-50'
                            }`}>
                              <Icon size={18} className={darkMode ? 'text-cyan-400' : 'text-cyan-600'} />
                            </div>
                            <span className={`font-medium text-sm ${
                              darkMode ? 'text-gray-200' : 'text-gray-700'
                            }`}>
                              {service.name}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </li>
            </ul>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className={`
                  p-2.5 rounded-xl transition-all duration-300
                  ${darkMode
                    ? 'bg-slate-800/50 border border-cyan-500/20 hover:bg-slate-800 hover:border-cyan-500/40'
                    : 'bg-gray-100 border border-gray-200 hover:bg-gray-200'
                  }
                `}
              >
                <Search size={18} className={darkMode ? 'text-cyan-400' : 'text-cyan-600'} />
              </button>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={`
                  p-2.5 rounded-xl transition-all duration-300
                  ${darkMode
                    ? 'bg-slate-800/50 border border-purple-500/20 hover:bg-slate-800 hover:border-purple-500/40'
                    : 'bg-gray-100 border border-gray-200 hover:bg-gray-200'
                  }
                `}
              >
                {darkMode ? (
                  <Sun size={18} className="text-yellow-400" />
                ) : (
                  <Moon size={18} className="text-indigo-600" />
                )}
              </button>

              {/* AI Assistant */}
              <button
                className={`
                  relative p-2.5 rounded-xl transition-all duration-300
                  ${darkMode
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/50'
                    : 'bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-300'
                  }
                `}
              >
                <Bot size={18} className={darkMode ? 'text-cyan-400' : 'text-cyan-600'} />
                
                <span className={`absolute top-0 right-0 w-2 h-2 rounded-full animate-pulse ${
                  darkMode ? 'bg-green-400' : 'bg-green-500'
                }`}></span>
              </button>

              {/* Profile */}
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className={`
                  relative p-2.5 rounded-xl transition-all duration-300
                  ${darkMode
                    ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-400/50'
                    : 'bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-300'
                  }
                `}
              >
                <User size={18} className={darkMode ? 'text-purple-400' : 'text-purple-600'} />
                
                <span className={`absolute top-0 right-0 w-2 h-2 rounded-full ${
                  darkMode ? 'bg-green-400' : 'bg-green-500'
                }`}></span>
              </button>

              {/* Profile Dropdown */}
              {profileOpen && (
                <div className={`
                  absolute top-full mt-3 right-0 w-64 rounded-2xl backdrop-blur-xl overflow-hidden
                  transition-all duration-300
                  ${darkMode
                    ? 'bg-slate-900/95 border border-purple-500/20 shadow-[0_8px_32px_rgba(168,85,247,0.15)]'
                    : 'bg-white/95 border border-gray-200 shadow-[0_8px_32px_rgba(0,0,0,0.1)]'
                  }
                `}>
                  {/* User Info */}
                  <div className={`px-5 py-4 border-b ${
                    darkMode ? 'border-purple-500/20 bg-purple-500/5' : 'border-gray-200 bg-purple-50/50'
                  }`}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold">
                        P
                      </div>
                      <div>
                        <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Pratik</p>
                        <p className={`text-sm ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>pratik@ai.com</p>
                      </div>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="py-2">
                    {[
                      { icon: User, label: "Profile" },
                      { icon: Settings, label: "Settings" },
                      { icon: LogOut, label: "Logout" }
                    ].map((item, idx) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={idx}
                          className={`
                            w-full px-5 py-2.5 flex items-center gap-3
                            transition-all duration-200
                            ${darkMode
                              ? 'hover:bg-purple-500/10 text-gray-300 hover:text-white'
                              : 'hover:bg-purple-50 text-gray-600 hover:text-gray-900'
                            }
                          `}
                        >
                          <Icon size={18} className={darkMode ? 'text-purple-400' : 'text-purple-600'} />
                          <span className="text-sm font-medium">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setOpen(!open)}
              className={`lg:hidden p-2 transition-colors ${
                darkMode ? 'text-white hover:text-cyan-400' : 'text-gray-900 hover:text-cyan-600'
              }`}
            >
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

          {/* Mobile Menu */}
          <div
            className={`
              lg:hidden overflow-hidden transition-all duration-500
              ${open ? "max-h-[600px] opacity-100 pb-5" : "max-h-0 opacity-0"}
            `}
          >
            <div className="pt-5 space-y-2">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeSection === item.name;
                
                return (
                  <div
                    key={index}
                    onClick={() => setActiveSection(item.name)}
                    className={`
                      px-4 py-3 rounded-xl cursor-pointer flex items-center gap-3
                      transition-all duration-300
                      ${isActive 
                        ? darkMode
                          ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                          : 'bg-cyan-50 text-cyan-600 border border-cyan-200'
                        : darkMode
                          ? 'hover:bg-white/5 text-gray-300'
                          : 'hover:bg-gray-100 text-gray-600'
                      }
                    `}
                  >
                    <Icon size={20} />
                    <span className="font-medium">{item.name}</span>
                  </div>
                );
              })}

              {/* Mobile Services */}
              <div className="px-4 py-2">
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className={`flex items-center gap-2 w-full transition-colors ${
                    darkMode ? 'text-gray-300 hover:text-cyan-400' : 'text-gray-600 hover:text-cyan-600'
                  }`}
                >
                  <Sparkles size={20} />
                  <span className="font-medium">Services</span>
                  <ChevronDown
                    size={16}
                    className={`ml-auto transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`}
                  />
                </button>
                
                {servicesOpen && (
                  <div className="mt-2 ml-6 space-y-1">
                    {services.map((service, idx) => {
                      const Icon = service.icon;
                      return (
                        <div
                          key={idx}
                          className={`py-2 px-3 rounded-lg cursor-pointer transition-all flex items-center gap-2 ${
                            darkMode ? 'hover:bg-cyan-500/10 text-gray-400' : 'hover:bg-cyan-50 text-gray-600'
                          }`}
                        >
                          <Icon size={16} className={darkMode ? 'text-cyan-400' : 'text-cyan-600'} />
                          <span className="text-sm">{service.name}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Mobile Actions */}
              <div className="flex gap-3 px-4 pt-4 border-t border-cyan-500/20">
                <button className={`
                  flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl transition-all
                  ${darkMode
                    ? 'bg-cyan-500/10 border border-cyan-400/40 text-cyan-400'
                    : 'bg-cyan-50 border border-cyan-200 text-cyan-600'
                  }
                `}>
                  <Bot size={20} />
                  <span className="font-medium text-sm">AI Chat</span>
                </button>
                <button className={`
                  px-4 py-3 rounded-xl transition-all
                  ${darkMode
                    ? 'bg-purple-500/10 border border-purple-400/40'
                    : 'bg-purple-50 border border-purple-200'
                  }
                `}>
                  <User size={20} className={darkMode ? 'text-purple-400' : 'text-purple-600'} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Search Modal */}
      {searchOpen && (
        <div
          onClick={() => setSearchOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 flex items-start justify-center pt-32 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`
              w-full max-w-2xl mx-6 rounded-2xl backdrop-blur-xl overflow-hidden
              transition-all duration-300
              ${darkMode
                ? 'bg-slate-900/95 border border-cyan-500/20 shadow-[0_8px_32px_rgba(0,255,255,0.2)]'
                : 'bg-white/95 border border-gray-200 shadow-[0_8px_32px_rgba(0,0,0,0.15)]'
              }
            `}
          >
            <div className={`px-6 py-5 border-b ${
              darkMode ? 'border-cyan-500/20' : 'border-gray-200'
            }`}>
              <div className="flex items-center gap-4">
                <Search size={22} className={darkMode ? 'text-cyan-400' : 'text-cyan-600'} />
                <input
                  type="text"
                  placeholder="Search anything..."
                  autoFocus
                  className={`
                    flex-1 bg-transparent text-xl outline-none
                    ${darkMode
                      ? 'text-white placeholder-gray-500'
                      : 'text-gray-900 placeholder-gray-400'
                    }
                  `}
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  className={`p-2 rounded-lg transition-all ${
                    darkMode ? 'hover:bg-cyan-500/10' : 'hover:bg-gray-100'
                  }`}
                >
                  <X size={22} className={darkMode ? 'text-cyan-400' : 'text-gray-600'} />
                </button>
              </div>
            </div>

            <div className="px-6 py-5">
              <p className={`text-xs font-semibold mb-3 ${
                darkMode ? 'text-cyan-400/60' : 'text-gray-500'
              }`}>QUICK LINKS</p>
              <div className="grid grid-cols-2 gap-2">
                {["Projects", "Skills", "Blog", "Contact"].map((link, idx) => (
                  <div
                    key={idx}
                    className={`
                      px-4 py-3 rounded-xl cursor-pointer transition-all
                      ${darkMode
                        ? 'bg-slate-800/50 hover:bg-slate-800 border border-cyan-500/10'
                        : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'
                      }
                    `}
                  >
                    <span className={`text-sm font-medium ${
                      darkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      {link}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Navbar;