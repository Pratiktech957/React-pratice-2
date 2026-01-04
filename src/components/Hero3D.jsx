import { motion, useSpring, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { 
  Code2, Palette, Cpu, Sparkles, 
  ChevronRight, ExternalLink, Github,
  Download, Award, Target, Zap, Layers,
  Box, Database, Rocket
} from "lucide-react";

const Hero = ({ darkMode = true }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [typingText, setTypingText] = useState("");
  const textArray = ["Full Stack Developer", "UI/UX Designer", "AI Enthusiast", "Tech Innovator"];
  const textIndex = useRef(0);
  const charIndex = useRef(0);
  const isDeleting = useRef(false);

  // Smooth spring animations for mouse tracking
  const springConfig = { damping: 25, stiffness: 100 };
  const mouseX = useSpring(0, springConfig);
  const mouseY = useSpring(0, springConfig);

  // Mouse tracking with smooth spring
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      mouseX.set(x);
      mouseY.set(y);
      setMousePosition({ x: x * 20, y: y * 20 });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // Scroll progress tracking
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setScrollProgress((currentScroll / totalScroll) * 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Typewriter effect
  useEffect(() => {
    const currentText = textArray[textIndex.current];
    const timeout = setTimeout(() => {
      if (!isDeleting.current && charIndex.current < currentText.length) {
        setTypingText(currentText.substring(0, charIndex.current + 1));
        charIndex.current += 1;
      } else if (isDeleting.current && charIndex.current > 0) {
        setTypingText(currentText.substring(0, charIndex.current - 1));
        charIndex.current -= 1;
      } else {
        isDeleting.current = !isDeleting.current;
        if (!isDeleting.current) {
          textIndex.current = (textIndex.current + 1) % textArray.length;
        }
      }
    }, isDeleting.current ? 50 : 150);

    return () => clearTimeout(timeout);
  }, [typingText]);

  const skills = [
    { icon: Code2, label: "React/Next.js", level: 95, color: "from-cyan-400 to-blue-500" },
    { icon: Cpu, label: "AI/ML", level: 88, color: "from-purple-400 to-pink-500" },
    { icon: Palette, label: "UI/UX Design", level: 92, color: "from-orange-400 to-red-500" },
    { icon: Sparkles, label: "Blockchain", level: 78, color: "from-green-400 to-emerald-500" },
  ];

  // Transform values for parallax
  const rotateX = useTransform(mouseY, [-1, 1], [5, -5]);
  const rotateY = useTransform(mouseX, [-1, 1], [-5, 5]);

  return (
    <section className={`relative ${darkMode ? 'bg-gradient-to-br from-gray-900 via-black to-gray-900' : 'bg-gradient-to-br from-gray-50 via-white to-gray-100'} min-h-screen flex items-center justify-center overflow-hidden`}>
      
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Dynamic Grid */}
        <motion.div 
          className="absolute inset-0 opacity-10" 
          style={{
            backgroundImage: `linear-gradient(${darkMode ? '#00d4ff' : '#0088cc'} 1px, transparent 1px), linear-gradient(90deg, ${darkMode ? '#00d4ff' : '#0088cc'} 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
          }}
          animate={{
            backgroundPosition: ['0px 0px', '80px 80px'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        
        {/* Gradient Orbs with Blur */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full blur-3xl"
            style={{
              width: `${300 + i * 50}px`,
              height: `${300 + i * 50}px`,
              left: `${10 + i * 12}%`,
              top: `${5 + (i % 3) * 30}%`,
              background: darkMode 
                ? `radial-gradient(circle, ${i % 3 === 0 ? 'rgba(6, 182, 212, 0.08)' : i % 3 === 1 ? 'rgba(59, 130, 246, 0.08)' : 'rgba(168, 85, 247, 0.08)'} 0%, transparent 70%)`
                : `radial-gradient(circle, ${i % 3 === 0 ? 'rgba(6, 182, 212, 0.12)' : i % 3 === 1 ? 'rgba(59, 130, 246, 0.12)' : 'rgba(168, 85, 247, 0.12)'} 0%, transparent 70%)`,
            }}
            animate={{
              scale: [1, 1.3, 1],
              x: [0, (i % 2 === 0 ? 30 : -30), 0],
              y: [0, (i % 3 === 0 ? 40 : -40), 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 15 + i * 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className={`absolute w-1 h-1 rounded-full ${darkMode ? 'bg-cyan-400/40' : 'bg-cyan-600/40'}`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 z-50 bg-transparent">
        <motion.div 
          className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
          style={{ width: `${scrollProgress}%` }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          
          {/* Left Column - Text Content */}
          <motion.div 
            className="lg:w-1/2 space-y-8"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
          >
            
            {/* Badge with Animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full backdrop-blur-md relative overflow-hidden group"
              style={{
                background: darkMode 
                  ? 'linear-gradient(135deg, rgba(6, 182, 212, 0.1), rgba(59, 130, 246, 0.1))' 
                  : 'linear-gradient(135deg, rgba(6, 182, 212, 0.15), rgba(59, 130, 246, 0.15))',
                border: `1px solid ${darkMode ? 'rgba(6, 182, 212, 0.3)' : 'rgba(6, 182, 212, 0.4)'}`,
              }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles size={18} className={darkMode ? 'text-cyan-400' : 'text-cyan-600'} />
              </motion.div>
              <span className={`text-sm font-semibold tracking-wide ${darkMode ? 'text-cyan-300' : 'text-cyan-700'}`}>
                Available for Projects
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-cyan-400/0 via-cyan-400/20 to-cyan-400/0"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>

            {/* Main Heading */}
            <div className="relative">
              <motion.h1 
                className={`text-5xl md:text-6xl lg:text-8xl font-black leading-tight tracking-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
              >
                Hi, I'm{" "}
                <span className="relative inline-block">
                  <motion.span
                    className={`relative z-10 ${darkMode ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500' : 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-700'}`}
                    animate={{
                      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                    }}
                    transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                    style={{ backgroundSize: '200% 200%' }}
                  >
                    Pratik
                  </motion.span>
                  <motion.span
                    className="absolute inset-0 blur-2xl opacity-40"
                    style={{
                      background: darkMode 
                        ? 'linear-gradient(90deg, #06b6d4, #3b82f6, #a855f7)' 
                        : 'linear-gradient(90deg, #0891b2, #2563eb, #9333ea)',
                    }}
                    animate={{
                      opacity: [0.3, 0.6, 0.3],
                      scale: [1, 1.05, 1],
                    }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                </span>
                <br />
                <span className="text-4xl md:text-5xl lg:text-7xl">Mohanty</span>
              </motion.h1>
            </div>

            {/* Typewriter Text */}
            <motion.div 
              className="h-10 flex items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <p className={`text-2xl md:text-3xl font-bold ${darkMode ? 'text-cyan-300' : 'text-cyan-700'}`}>
                {typingText}
                <motion.span 
                  className={darkMode ? 'text-cyan-400' : 'text-cyan-600'}
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                >
                  |
                </motion.span>
              </p>
            </motion.div>

            {/* Description */}
            <motion.p
              className={`text-lg md:text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} leading-relaxed max-w-xl`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              I craft digital experiences that blend cutting-edge technology with stunning design. 
              With expertise in full-stack development, AI integration, and user-centered design, 
              I transform complex ideas into elegant solutions.
            </motion.p>

            {/* Skills Progress Bars */}
            <motion.div 
              className="space-y-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              <div className="flex items-center gap-2">
                <Target size={22} className={darkMode ? 'text-cyan-400' : 'text-cyan-600'} />
                <span className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>Core Expertise</span>
              </div>
              
              {skills.map((skill, index) => (
                <motion.div 
                  key={index} 
                  className="space-y-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 + index * 0.1 }}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <skill.icon size={20} className={darkMode ? 'text-cyan-400' : 'text-cyan-600'} />
                      <span className={`font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>{skill.label}</span>
                    </div>
                    <span className={`text-sm font-bold ${darkMode ? 'text-cyan-300' : 'text-cyan-700'}`}>{skill.level}%</span>
                  </div>
                  <div className={`h-2.5 rounded-full ${darkMode ? 'bg-gray-800/60' : 'bg-gray-200'} overflow-hidden relative`}>
                    <motion.div
                      className={`h-full rounded-full bg-gradient-to-r ${skill.color} relative overflow-hidden`}
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ delay: 1.2 + index * 0.1, duration: 1.2, ease: [0.6, 0.05, 0.01, 0.9] }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                        animate={{ x: ['-100%', '200%'] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 2 + index * 0.2 }}
                      />
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-wrap gap-4 pt-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05, boxShadow: darkMode ? '0 20px 40px rgba(6, 182, 212, 0.3)' : '0 20px 40px rgba(6, 182, 212, 0.2)' }}
                whileTap={{ scale: 0.98 }}
                className="group relative flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-white overflow-hidden"
                style={{
                  background: darkMode 
                    ? 'linear-gradient(135deg, #06b6d4, #3b82f6)' 
                    : 'linear-gradient(135deg, #0891b2, #2563eb)',
                }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
                <span className="relative z-10">View Projects</span>
                <ChevronRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, backgroundColor: darkMode ? 'rgba(6, 182, 212, 0.1)' : 'rgba(6, 182, 212, 0.08)' }}
                whileTap={{ scale: 0.98 }}
                className={`group flex items-center gap-2 px-8 py-4 rounded-2xl font-bold border-2 transition-all ${darkMode
                  ? 'border-cyan-500/50 text-cyan-300'
                  : 'border-cyan-500 text-cyan-700'
                }`}
              >
                <Download size={20} />
                <span>Download CV</span>
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div 
              className="flex gap-8 pt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6 }}
            >
              {[
                { icon: Github, label: "GitHub", color: darkMode ? "hover:text-white" : "hover:text-black" },
                { icon: ExternalLink, label: "LinkedIn", color: "hover:text-blue-500" },
                { icon: Award, label: "LeetCode", color: "hover:text-yellow-500" },
                { icon: Zap, label: "CodePen", color: "hover:text-green-500" },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ y: -8, scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex flex-col items-center gap-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'} ${social.color} transition-all duration-300`}
                >
                  <social.icon size={26} strokeWidth={2} />
                  <span className="text-xs font-semibold">{social.label}</span>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Enhanced 3D Visual */}
          <motion.div 
            className="lg:w-1/2 relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.6, 0.05, 0.01, 0.9] }}
          >
            <motion.div
              className="relative"
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
                perspective: 1000,
              }}
            >
              {/* Main Container */}
              <motion.div
                className={`relative rounded-[2.5rem] overflow-hidden backdrop-blur-sm border-2 ${darkMode ? 'border-cyan-500/30 bg-gradient-to-br from-gray-900/50 to-black/50' : 'border-cyan-400/40 bg-gradient-to-br from-white/50 to-gray-100/50'}`}
                animate={{
                  y: [0, -15, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{
                  boxShadow: darkMode 
                    ? '0 40px 80px rgba(6, 182, 212, 0.15), 0 0 0 1px rgba(6, 182, 212, 0.1)' 
                    : '0 40px 80px rgba(6, 182, 212, 0.2), 0 0 0 1px rgba(6, 182, 212, 0.15)',
                }}
              >
                <div className="relative h-[600px] w-full flex items-center justify-center p-8">
                  {/* Concentric Rotating Rings */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    {[1, 2, 3, 4, 5].map((ring) => (
                      <motion.div
                        key={ring}
                        className={`absolute rounded-full`}
                        style={{
                          width: `${ring * 110}px`,
                          height: `${ring * 110}px`,
                          border: `${ring === 3 ? '2px' : '1px'} solid ${darkMode ? `rgba(6, 182, 212, ${0.15 / ring})` : `rgba(6, 182, 212, ${0.25 / ring})`}`,
                        }}
                        animate={{
                          rotate: ring % 2 === 0 ? 360 : -360,
                          scale: [1, 1.05, 1],
                        }}
                        transition={{
                          rotate: {
                            duration: 15 + ring * 3,
                            repeat: Infinity,
                            ease: "linear",
                          },
                          scale: {
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }
                        }}
                      />
                    ))}
                  </div>
                  
                  {/* Central Profile Container */}
                  <motion.div
                    className="relative z-10"
                    animate={{
                      scale: [1, 1.03, 1],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <div className={`relative w-72 h-72 rounded-full p-1.5`}
                      style={{
                        background: darkMode 
                          ? 'linear-gradient(135deg, #06b6d4, #3b82f6, #a855f7)' 
                          : 'linear-gradient(135deg, #0891b2, #2563eb, #9333ea)',
                      }}
                    >
                      <div className={`w-full h-full rounded-full ${darkMode ? 'bg-gray-900' : 'bg-white'} flex items-center justify-center relative overflow-hidden`}>
                        {/* Animated Background Pattern */}
                        <motion.div
                          className="absolute inset-0"
                          style={{
                            backgroundImage: `radial-gradient(circle, ${darkMode ? 'rgba(6, 182, 212, 0.1)' : 'rgba(6, 182, 212, 0.15)'} 1px, transparent 1px)`,
                            backgroundSize: '20px 20px',
                          }}
                          animate={{
                            backgroundPosition: ['0px 0px', '20px 20px'],
                          }}
                          transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: "linear"
                          }}
                        />
                        
                        {/* Initials */}
                        <div className="relative z-10 text-9xl font-black"
                          style={{
                            background: darkMode 
                              ? 'linear-gradient(135deg, #06b6d4, #3b82f6, #a855f7)' 
                              : 'linear-gradient(135deg, #0891b2, #2563eb, #9333ea)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                          }}
                        >
                          PM
                        </div>
                      </div>
                      
                      {/* Orbiting Tech Icons */}
                      {[
                        { icon: Code2, angle: 0, color: 'cyan', delay: 0 },
                        { icon: Database, angle: 90, color: 'blue', delay: 0.5 },
                        { icon: Cpu, angle: 180, color: 'purple', delay: 1 },
                        { icon: Rocket, angle: 270, color: 'pink', delay: 1.5 },
                      ].map((item, idx) => (
                        <motion.div
                          key={idx}
                          className={`absolute w-16 h-16 rounded-2xl backdrop-blur-md flex items-center justify-center border`}
                          style={{
                            background: darkMode 
                              ? `linear-gradient(135deg, rgba(${item.color === 'cyan' ? '6, 182, 212' : item.color === 'blue' ? '59, 130, 246' : item.color === 'purple' ? '168, 85, 247' : '236, 72, 153'}, 0.15), rgba(${item.color === 'cyan' ? '6, 182, 212' : item.color === 'blue' ? '59, 130, 246' : item.color === 'purple' ? '168, 85, 247' : '236, 72, 153'}, 0.05))` 
                              : `linear-gradient(135deg, rgba(${item.color === 'cyan' ? '6, 182, 212' : item.color === 'blue' ? '59, 130, 246' : item.color === 'purple' ? '168, 85, 247' : '236, 72, 153'}, 0.2), rgba(${item.color === 'cyan' ? '6, 182, 212' : item.color === 'blue' ? '59, 130, 246' : item.color === 'purple' ? '168, 85, 247' : '236, 72, 153'}, 0.1))`,
                            borderColor: darkMode 
                              ? `rgba(${item.color === 'cyan' ? '6, 182, 212' : item.color === 'blue' ? '59, 130, 246' : item.color === 'purple' ? '168, 85, 247' : '236, 72, 153'}, 0.3)` 
                              : `rgba(${item.color === 'cyan' ? '6, 182, 212' : item.color === 'blue' ? '59, 130, 246' : item.color === 'purple' ? '168, 85, 247' : '236, 72, 153'}, 0.4)`,
                            top: '50%',
                            left: '50%',
                          }}
                          animate={{
                            rotate: [item.angle, item.angle + 360],
                            x: [
                              Math.cos((item.angle * Math.PI) / 180) * 180 - 32,
                              Math.cos(((item.angle + 360) * Math.PI) / 180) * 180 - 32,
                            ],
                            y: [
                              Math.sin((item.angle * Math.PI) / 180) * 180 - 32,
                              Math.sin(((item.angle + 360) * Math.PI) / 180) * 180 - 32,
                            ],
                          }}
                          transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "linear",
                            delay: item.delay,
                          }}
                        >
                          <item.icon 
                            className={`${darkMode ? `text-${item.color}-400` : `text-${item.color}-600`}`} 
                            size={28} 
                            strokeWidth={2.5}
                          />
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Floating Particles Around */}
                  {[...Array(15)].map((_, i) => (
                    <motion.div
                      key={`float-${i}`}
                      className={`absolute w-2 h-2 rounded-full ${darkMode ? 'bg-cyan-400/60' : 'bg-cyan-600/60'}`}
                      style={{
                        left: `${20 + (i * 5) % 70}%`,
                        top: `${15 + (i * 7) % 70}%`,
                      }}
                      animate={{
                        y: [0, -30, 0],
                        x: [(i % 2 === 0 ? -10 : 10
), 0, (i % 2 === 0 ? -10 : 10)],
                        opacity: [0, 1, 0],             
                        scale: [0, 1.5, 0],
                      }}
                      transition={{
                        duration: 4 + (i % 5),
                        repeat: Infinity,
                        delay: i * 0.3,
                        ease: "easeInOut"
                      }}
                    />  
                  ))}
                </div>

              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;