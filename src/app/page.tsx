'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Terminal, Cpu, Shield, Zap, Database, Globe, Smartphone, ArrowRight, Calendar, MapPin, Phone, ExternalLink } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [bootSequence, setBootSequence] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Predefined positions for floating boxes to avoid Math.random() in render
  const floatingBoxes = useMemo(() => [
    { id: 0, left: 10, top: 20, duration: 4.2, delay: 0.5 },
    { id: 1, left: 25, top: 60, duration: 3.8, delay: 1.2 },
    { id: 2, left: 45, top: 15, duration: 4.5, delay: 0.3 },
    { id: 3, left: 70, top: 40, duration: 3.5, delay: 1.8 },
    { id: 4, left: 85, top: 75, duration: 4.0, delay: 0.8 },
    { id: 5, left: 15, top: 85, duration: 3.7, delay: 1.5 },
    { id: 6, left: 55, top: 30, duration: 4.3, delay: 0.2 },
    { id: 7, left: 35, top: 70, duration: 3.9, delay: 1.0 },
    { id: 8, left: 90, top: 25, duration: 4.1, delay: 0.6 },
    { id: 9, left: 20, top: 50, duration: 3.6, delay: 1.4 },
    { id: 10, left: 65, top: 10, duration: 4.4, delay: 0.4 },
    { id: 11, left: 40, top: 90, duration: 3.8, delay: 1.6 },
    { id: 12, left: 80, top: 55, duration: 4.2, delay: 0.7 },
    { id: 13, left: 5, top: 35, duration: 3.5, delay: 1.3 },
    { id: 14, left: 50, top: 80, duration: 4.0, delay: 0.9 },
    { id: 15, left: 75, top: 5, duration: 3.7, delay: 1.1 },
    { id: 16, left: 30, top: 45, duration: 4.3, delay: 0.5 },
    { id: 17, left: 60, top: 65, duration: 3.9, delay: 1.7 },
    { id: 18, left: 95, top: 50, duration: 4.1, delay: 0.3 },
    { id: 19, left: 12, top: 95, duration: 3.6, delay: 1.9 },
  ], []);

  const bootMessages = [
    '> Initializing Verticals...',
    '> Loading Frontend Arsenal...',
    '> Hardening Security Protocols...',
    '> Mounting Mobile Ecosystem...',
    '> Syncing Cloud Infrastructure...',
    '> System Ready. Welcome, Architect.'
  ];

  const projects = [
    {
      title: "BestPriceKSA",
      description: "Enterprise retail ERP that eliminated 'Blind Profits' by centralizing inventory and finance into a single horizontal Command Strip",
      tech: ["React", "PHP", "MySQL", "Role-based access"],
      github: "https://github.com/ATdeveloper911",
      live: "https://bestpriceksa.com",
      year: "2024"
    },
    {
      title: "Gold Bazar",
      description: "Physics-based laboratory suite implementing Archimedes' Principle and traditional Tola/Masha/Ratti weight conversion",
      tech: ["React Native", "Electron", "MERN", "REST APIs"],
      github: "https://github.com/ATdeveloper911/react-native",
      year: "2024"
    },
    {
      title: "VeraBolt",
      description: "Resilient SaaS featuring Pro License Activation via hardware-fingerprinting and integrated Poker AI logic built on local-first, offline-synced architecture",
      tech: ["Flutter", "Riverpod", "Isar", "Supabase"],
      github: "https://github.com/ATdeveloper911/flutter-",
      year: "2023"
    },
    {
      title: "MindSpace",
      description: "Mental wellness ecosystem that leverages Gemini AI for Sentiment Analysis to provide actionable wellness data",
      tech: ["MERN", "React Native", "Gemini AI", "Analytics"],
      github: "https://github.com/ATdeveloper911/react-native",
      year: "2023"
    },
    {
      title: "AIILP",
      description: "Academic-Industry Linkage Platform featuring Bulk Student Onboarding (<60s) and real-time internship status tracking",
      tech: ["React", "Supabase", "PostgreSQL", "RBAC"],
      github: "https://github.com/ATdeveloper911/mern-stack/tree/main/AIILP",
      year: "2022"
    },
    {
      title: "BloodLink",
      description: "Life-critical medical logistics system using Socket.IO to reduce matching latency during emergencies",
      tech: ["MERN", "Socket.IO", "Real-time", "Medical"],
      github: "https://github.com/ATdeveloper911/mern-stack/tree/main/blood_donations_system",
      year: "2023"
    },
    {
      title: "Smart Complaint System",
      description: "Governance tool that decentralizes accountability through automated 24h escalation and RLS-protected timelines",
      tech: ["Flutter", "Supabase", "RLS", "Automation"],
      github: "https://github.com/ATdeveloper911/flutter-",
      year: "2023"
    },
    {
      title: "Smart Budget Analyzer",
      description: "Transforming raw transaction data into actionable financial strategy through automated categorization and predictive spending alerts",
      tech: ["React Native", "AI", "Analytics", "Finance"],
      github: "https://github.com/ATdeveloper911/react-native",
      year: "2023"
    }
  ];

  useEffect(() => {
    const bootInterval = setInterval(() => {
      setBootSequence((prev) => {
        if (prev >= bootMessages.length - 1) {
          clearInterval(bootInterval);
          setTimeout(() => setIsLoading(false), 800);
          return prev;
        }
        return prev + 1;
      });
    }, 400);

    return () => clearInterval(bootInterval);
  }, [bootMessages.length]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left - rect.width / 2) / 50,
          y: (e.clientY - rect.top - rect.height / 2) / 50
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Auto-scroll projects carousel with pause/resume
  useEffect(() => {
    if (isCarouselPaused) return;

    const interval = setInterval(() => {
      setCurrentProjectIndex((prev) => (prev + 1) % projects.length);
      if (scrollContainerRef.current) {
        const cardWidth = 400 + 24; // card width + gap
        scrollContainerRef.current.scrollTo({
          left: ((currentProjectIndex + 1) % projects.length) * cardWidth,
          behavior: 'smooth'
        });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [currentProjectIndex, projects.length, isCarouselPaused]);

  const handleProjectInteraction = () => {
    setIsCarouselPaused(true);
  };

  const handleProjectInteractionEnd = () => {
    setIsCarouselPaused(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0d1117] flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-full max-w-2xl"
        >
          <div className="font-mono space-y-2">
            {bootMessages.slice(0, bootSequence + 1).map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="text-[#58a6ff] text-sm md:text-base flex items-center gap-2"
              >
                <Terminal size={16} className="flex-shrink-0" />
                <span>{msg}</span>
                {i === bootSequence && (
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="inline-block w-2 h-4 bg-[#58a6ff] ml-1"
                  />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0d1117] text-white">
      {/* Hero Section with Grid Background */}
      <section 
        ref={heroRef}
        className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24 relative overflow-hidden"
      >
        {/* Animated Grid Background with Boxes */}
        <div 
          className="absolute inset-0 grid-background opacity-30"
          style={{
            transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
          }}
        >
          {/* Floating boxes animation */}
          {floatingBoxes.map((box) => (
            <motion.div
              key={box.id}
              className="absolute w-2 h-2 border border-[#00f5ff]/20"
              style={{
                left: `${box.left}%`,
                top: `${box.top}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.5, 0.2],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: box.duration,
                repeat: Infinity,
                delay: box.delay,
              }}
            />
          ))}
        </div>
        
        {/* Gradient Overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0d1117]/50 to-[#0d1117] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-[#00f5ff] font-mono text-sm mb-4 flex items-center gap-2"
            >
              <Terminal size={16} />
              <span>SYSTEM_STATUS: OPERATIONAL</span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Asadullah
            </h1>
            <p className="text-xl md:text-2xl text-[#a594fd] mb-6 font-light">
              Multi-Vertical Architect
            </p>
            <p className="text-base md:text-lg text-[#8b949e] mb-8 leading-relaxed max-w-xl">
              Orchestrating <span className="text-[#00f5ff]">systemic untethering</span> across Web, Mobile, and Desktop. 
              Building zero-knowledge ecosystems with enterprise-grade security and AI-powered intelligence.
            </p>

            <div className="flex gap-6 mb-8">
              <a
                href="https://github.com/ATdeveloper911"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8b949e] hover:text-[#00f5ff] transition-colors"
                aria-label="GitHub"
              >
                <Github size={22} />
              </a>
              <a
                href="https://www.linkedin.com/in/asadullah-%F0%9F%99%82-5475a4352"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8b949e] hover:text-[#00f5ff] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={22} />
              </a>
              <a
                href="mailto:asadullah.devop@gmail.com"
                className="text-[#8b949e] hover:text-[#00f5ff] transition-colors"
                aria-label="Email"
              >
                <Mail size={22} />
              </a>
              <a
                href="https://wa.me/923039566670"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8b949e] hover:text-[#00f5ff] transition-colors"
                aria-label="WhatsApp"
              >
                <Phone size={22} />
              </a>
            </div>

            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(0,245,255,0.8)" }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-4 bg-gradient-to-r from-[#00f5ff] to-[#00d4ff] text-[#0d1117] font-semibold shadow-[0_0_20px_rgba(0,245,255,0.4)] transition-all duration-300 relative overflow-hidden group"
            >
              <span className="relative z-10">Explore Command Center</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[#00d4ff] to-[#00f5ff] opacity-0 group-hover:opacity-100 transition-opacity"
                initial={false}
              />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto">
              {/* Animated glow effect behind image */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-[#00f5ff]/30 to-[#a594fd]/30 blur-3xl rounded-full"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="relative w-full h-full"
              >
                <Image
                  src="/profile-picture.png"
                  alt="Asadullah"
                  fill
                  className="object-cover rounded-2xl relative z-10 border-2 border-[#a594fd]/30 hover:border-[#00f5ff]/50 transition-all"
                  priority
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Me Section */}
      <section className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto border-t border-[#a594fd]/20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            About Me
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[#8b949e] mb-16"
          >
            System architect and full-stack engineer
          </motion.p>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-lg text-[#8b949e] mb-6 leading-relaxed">
                I&apos;m a <span className="text-[#00f5ff]">Full-Stack Software Engineer</span> from Pakistan, 
                specializing in building scalable web and mobile applications using modern technologies.
              </p>
              <p className="text-lg text-[#8b949e] mb-6 leading-relaxed">
                Currently pursuing <span className="text-[#a594fd]">BS Software Engineering</span> at COMSATS University Islamabad, 
                I focus on creating production-ready solutions with React, Next.js, Node.js, Laravel, Flutter, 
                and AI-driven technologies.
              </p>
              <p className="text-lg text-[#8b949e] leading-relaxed">
                My approach combines <span className="text-[#00f5ff]">zero-knowledge security principles</span> with 
                enterprise-grade architecture to deliver robust, scalable systems across Web, Mobile, and Desktop platforms.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h3 className="text-2xl font-bold mb-6 text-[#00f5ff]">Core Competencies</h3>
              <div className="space-y-4">
                {[
                  { skill: 'React.js & Next.js', level: 95 },
                  { skill: 'Node.js & Express.js', level: 90 },
                  { skill: 'Laravel & PHP', level: 88 },
                  { skill: 'Flutter & React Native', level: 92 },
                  { skill: 'TypeScript & JavaScript', level: 94 },
                  { skill: 'PostgreSQL & MongoDB', level: 87 },
                  { skill: 'Docker & CI/CD', level: 85 },
                  { skill: 'AI Integration', level: 80 }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <div className="flex justify-between mb-2">
                      <span className="text-[#8b949e] text-sm font-mono">{item.skill}</span>
                      <span className="text-[#00f5ff] text-xs font-mono">{item.level}%</span>
                    </div>
                    <div className="h-1 bg-[#0d1117] border border-[#a594fd]/20 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.level}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + 0.2, duration: 0.8, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-[#00f5ff] to-[#a594fd]"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Tech Arsenal with Glassmorphism & Marquee */}
      <section className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto border-t border-[#a594fd]/20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Tech Arsenal
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[#8b949e] mb-12"
          >
            Multi-vertical mastery across the stack
          </motion.p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: Globe, title: 'Frontend', color: '#00f5ff', techs: ['React', 'Next.js', 'TypeScript', 'Tailwind'] },
              { icon: Database, title: 'Backend', color: '#a594fd', techs: ['Node.js', 'Laravel', 'Express.js', 'PHP'] },
              { icon: Smartphone, title: 'Mobile', color: '#00f5ff', techs: ['Flutter', 'React Native', 'Expo', 'Dart'] },
              { icon: Database, title: 'Database', color: '#a594fd', techs: ['PostgreSQL', 'MongoDB', 'Supabase', 'Firebase', 'Redis', 'Prisma'] },
              { icon: Shield, title: 'Cloud & DevOps', color: '#00f5ff', techs: ['Docker', 'AWS', 'CI/CD', 'Nginx', 'Vercel', 'Git'] },
              { icon: Cpu, title: 'AI & ML', color: '#a594fd', techs: ['Gemini AI', 'OpenAI', 'TensorFlow', 'Python', 'NLP', 'Prompt Engineering'] }
            ].map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6, ease: "easeOut" }}
                whileHover={{ y: -8, scale: 1.03 }}
                className="glass p-6 hover:border-[#a594fd]/50 transition-all group"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.2, duration: 0.4 }}
                >
                  <category.icon 
                    size={32} 
                    className="mb-4" 
                    style={{ color: category.color }}
                  />
                </motion.div>
                <h3 className="text-xl font-bold mb-4">{category.title}</h3>
                <div className="space-y-2">
                  {category.techs.map((tech, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.15 + i * 0.1, duration: 0.4 }}
                      className="text-sm text-[#8b949e] group-hover:text-white transition-colors"
                    >
                      → {tech}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Marquee Scrolling Tech Icons */}
          <div className="relative overflow-hidden py-8 border-y border-[#a594fd]/20">
            <motion.div
              animate={{ x: [0, -1000] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="flex gap-8 whitespace-nowrap"
            >
              {[
                { icon: Globe, name: 'React' },
                { icon: Database, name: 'Node.js' },
                { icon: Smartphone, name: 'Flutter' },
                { icon: Shield, name: 'Security' },
                { icon: Cpu, name: 'AI/ML' },
                { icon: Zap, name: 'Performance' },
                { icon: Globe, name: 'Next.js' },
                { icon: Database, name: 'Laravel' },
                { icon: Smartphone, name: 'React Native' },
                { icon: Shield, name: 'Zero-Knowledge' },
                { icon: Cpu, name: 'TypeScript' },
                { icon: Zap, name: 'Optimization' }
              ].map((item, i) => (
                <div 
                  key={i}
                  className="glass px-6 py-3 flex items-center gap-3 border-[#a594fd]/30"
                >
                  <item.icon size={20} className="text-[#00f5ff]" />
                  <span className="text-sm font-mono">{item.name}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Project Showreel - Horizontal Scroll */}
      <section id="projects" className="py-24 border-t border-[#a594fd]/20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="px-6 md:px-12 lg:px-24 max-w-7xl mx-auto mb-12"
        >
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Project Showreel
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[#8b949e]"
          >
            System specs and deployment architecture
          </motion.p>
        </motion.div>

        <div 
          ref={scrollContainerRef}
          className="overflow-x-auto pb-8 scrollbar-hide scroll-smooth"
          onMouseEnter={handleProjectInteraction}
          onMouseLeave={handleProjectInteractionEnd}
          onTouchStart={handleProjectInteraction}
          onTouchEnd={handleProjectInteractionEnd}
        >
          <div className="flex gap-6 px-6 md:px-12 lg:px-24">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="glass min-w-[350px] md:min-w-[400px] p-6 hover:border-[#00f5ff]/50 transition-all group cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold group-hover:text-[#00f5ff] transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-xs text-[#8b949e] font-mono">{project.year}</span>
                </div>

                <p className="text-[#8b949e] mb-6 leading-relaxed text-sm">
                  {project.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-xs font-mono text-[#a594fd] mb-3 uppercase tracking-wider">
                    System Specs
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {project.tech.map((tech, i) => (
                      <div 
                        key={i}
                        className="text-xs font-mono text-[#8b949e] flex items-center gap-2"
                      >
                        <div className="w-1 h-1 bg-[#00f5ff] rounded-full" />
                        {tech}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#00f5ff] hover:gap-3 transition-all text-sm font-mono group"
                  >
                    <span>VIEW_CODE</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#a594fd] hover:text-[#00f5ff] hover:gap-3 transition-all text-sm font-mono group"
                    >
                      <ExternalLink size={14} />
                      <span>LIVE</span>
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto border-t border-[#a594fd]/20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Experience
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[#8b949e] mb-16"
          >
            Deployment history and operational milestones
          </motion.p>
          
          <div className="space-y-12">
            {[
              {
                role: "Full-Stack Developer",
                company: "Freelance",
                period: "2022 - Present",
                description: "Architecting cross-platform ecosystems with zero-knowledge security. Deploying enterprise-grade solutions across Web, Mobile, and Desktop verticals."
              },
              {
                role: "Software Engineer",
                company: "Various Projects",
                period: "2022 - Present",
                description: "Built scalable microservices and contributed to open-source infrastructure. Specialized in performance optimization and secure architecture patterns."
              }
            ].map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.7, ease: "easeOut" }}
                whileHover={{ x: 10, scale: 1.02 }}
                className="glass p-6 border-l-4 border-[#00f5ff] cursor-pointer"
              >
                <div className="flex items-center gap-2 text-xs text-[#8b949e] font-mono mb-3">
                  <Calendar size={14} />
                  <span>{exp.period}</span>
                </div>
                <h3 className="text-2xl font-bold mb-2 text-[#00f5ff]">{exp.role}</h3>
                <p className="text-lg text-[#a594fd] mb-4">{exp.company}</p>
                <p className="text-[#8b949e] leading-relaxed">{exp.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Education */}
      <section className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto border-t border-[#a594fd]/20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Education
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[#8b949e] mb-16"
          >
            Academic foundation and certifications
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            whileHover={{ x: 10, scale: 1.02 }}
            className="glass p-6 border-l-4 border-[#a594fd] cursor-pointer"
          >
            <div className="flex items-center gap-2 text-xs text-[#8b949e] font-mono mb-3">
              <Calendar size={14} />
              <span>2022 - 2026 (8th Semester)</span>
            </div>
            <h3 className="text-2xl font-bold mb-2">BS Software Engineering</h3>
            <p className="text-lg text-[#a594fd] mb-4">COMSATS University Islamabad</p>
            <p className="text-[#8b949e] leading-relaxed">
              Specialized in distributed systems, algorithm optimization, and modern full-stack architectures. 
              Focus on security protocols and AI integration.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Contact Command Center */}
      <section id="contact" className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto border-t border-[#a594fd]/20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Initiate Contact
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[#8b949e] mb-16"
          >
            Open communication channels
          </motion.p>
          
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-lg text-[#8b949e] mb-8 leading-relaxed">
                Available for enterprise-grade projects and strategic consulting. 
                Let&apos;s architect your next zero-knowledge ecosystem.
              </p>
              <div className="space-y-4">
                <motion.div 
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-4 text-[#8b949e] hover:text-[#00f5ff] transition-colors group"
                >
                  <Mail size={20} className="text-[#00f5ff]" />
                  <a href="mailto:asadullah.devop@gmail.com" className="font-mono text-sm">
                    asadullah.devop@gmail.com
                  </a>
                </motion.div>
                <motion.div 
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-4 text-[#8b949e] group"
                >
                  <MapPin size={20} className="text-[#a594fd]" />
                  <span className="font-mono text-sm">Pakistan</span>
                </motion.div>
                <motion.div 
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-4 text-[#8b949e] hover:text-[#00f5ff] transition-colors group"
                >
                  <Phone size={20} className="text-[#a594fd]" />
                  <a href="tel:+923039566670" className="font-mono text-sm">
                    +92 303 9566670
                  </a>
                </motion.div>
                <motion.div 
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-4 text-[#8b949e] hover:text-[#00f5ff] transition-colors group"
                >
                  <Phone size={20} className="text-[#00f5ff]" />
                  <a href="https://wa.me/923039566670" target="_blank" rel="noopener noreferrer" className="font-mono text-sm">
                    WhatsApp: +92 303 9566670
                  </a>
                </motion.div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="glass p-8"
            >
              <h3 className="text-xl font-bold mb-6 text-[#00f5ff]">Connect</h3>
              <div className="flex gap-6">
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://github.com/ATdeveloper911"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 glass hover:border-[#00f5ff]/50 transition-colors"
                >
                  <Github size={24} className="text-[#00f5ff]" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://www.linkedin.com/in/asadullah-%F0%9F%99%82-5475a4352"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 glass hover:border-[#00f5ff]/50 transition-colors"
                >
                  <Linkedin size={24} className="text-[#00f5ff]" />
                </motion.a>
              </div>
              <div className="mt-8 pt-8 border-t border-[#a594fd]/20">
                <p className="text-xs font-mono text-[#8b949e] mb-2">SYSTEM_STATUS</p>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#00f5ff] rounded-full animate-pulse" />
                  <span className="text-sm text-[#00f5ff]">Available for Projects</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 md:px-12 lg:px-24 border-t border-[#a594fd]/20 bg-gradient-to-b from-[#0d1117] to-[#0a0e13]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Logo & Brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-start"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="relative w-12 h-12 rounded-lg overflow-hidden border-2 border-[#00f5ff]/30 hover:border-[#00f5ff] transition-all">
                  <Image
                    src="/logo.jpg"
                    alt="Asadullah Logo"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Asadullah</h3>
                  <p className="text-xs text-[#a594fd] font-mono">Multi-Vertical Architect</p>
                </div>
              </div>
              <p className="text-sm text-[#8b949e] leading-relaxed">
                Building zero-knowledge ecosystems with enterprise-grade security across Web, Mobile, and Desktop platforms.
              </p>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h4 className="text-sm font-bold text-[#00f5ff] mb-4 uppercase tracking-wider">Quick Links</h4>
              <div className="space-y-2">
                {[
                  { name: 'About', href: '#about' },
                  { name: 'Projects', href: '#projects' },
                  { name: 'Experience', href: '#experience' },
                  { name: 'Contact', href: '#contact' }
                ].map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.href}
                    whileHover={{ x: 5 }}
                    className="block text-sm text-[#8b949e] hover:text-[#00f5ff] transition-colors font-mono"
                  >
                    → {link.name}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Connect */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="text-sm font-bold text-[#00f5ff] mb-4 uppercase tracking-wider">Connect</h4>
              <div className="flex gap-3 mb-4">
                {[
                  { icon: Github, href: 'https://github.com/ATdeveloper911', label: 'GitHub' },
                  { icon: Linkedin, href: 'https://www.linkedin.com/in/asadullah-%F0%9F%99%82-5475a4352', label: 'LinkedIn' },
                  { icon: Mail, href: 'mailto:asadullah.devop@gmail.com', label: 'Email' }
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 glass hover:border-[#00f5ff]/50 transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon size={18} className="text-[#00f5ff]" />
                  </motion.a>
                ))}
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#8b949e]">
                <Terminal size={14} className="text-[#00f5ff]" />
                <span>SYSTEM_VERSION: 2026.1</span>
              </div>
            </motion.div>
          </div>

          {/* Bottom Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="pt-8 border-t border-[#a594fd]/20"
          >
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-[#8b949e] text-sm font-mono">
                © 2026 Asadullah • Multi-Vertical Architect
              </p>
              <p className="text-[#8b949e]/60 text-xs font-mono">
                Built with Next.js, TypeScript & Zero-Knowledge Principles
              </p>
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
