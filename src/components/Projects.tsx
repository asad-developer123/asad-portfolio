'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, Star } from 'lucide-react';

const projects = [
  {
    title: "Gold Bazar",
    description: "Cross-Platform Gold Laboratory Suite modernizing the gold testing industry with lab-grade Mobile + Desktop ecosystem",
    complexity: 9,
    tech: ["React Native", "Electron", "MERN", "REST APIs"],
    highlights: [
      "Lab-grade physics engine (Archimedes' Principle)",
      "Localized math: Ratti/Masha/Tola conversion",
      "Zero-manual-error calculation"
    ],
    impact: "Replaced fragile manual workflows and delivered cross-platform Gold Laboratory OS",
    github: "#",
    demo: "#",
    featured: true
  },
  {
    title: "BestPriceKSA",
    description: "Enterprise Retail Command Center moving retail operations beyond the Spreadsheet Bottleneck",
    complexity: 8,
    tech: ["React", "PHP", "MySQL", "Role-based access"],
    highlights: [
      "Store Command Strip UI: horizontal live stock view",
      "Dynamic Purchase Order engine",
      "100% accountability through audit-proof ledger"
    ],
    impact: "Eliminated Ghost Stock drift and made net profit measurable",
    github: "#",
    demo: "#",
    featured: true
  },
  {
    title: "VeraBolt",
    description: "Ultra-Secure Pro License Ecosystem with local-first, cloud-synced platform that stays fully operational offline",
    complexity: 8,
    tech: ["Flutter", "Riverpod", "Isar", "Supabase"],
    highlights: [
      "Offline-first core with local Isar commit",
      "Hardware fingerprinting for device-locked licenses",
      "Work-anywhere reliability with zero signal"
    ],
    impact: "Reduced perceived latency via offline caching and delivered total license fleet control",
    github: "#",
    demo: "#",
    featured: false
  },
  {
    title: "Dele.to",
    description: "Zero-knowledge secret sharing app using client-side encryption and expiring storage",
    complexity: 9,
    tech: ["Next.js", "Web Crypto API", "AES-256-GCM", "Upstash Redis"],
    highlights: [
      "Zero-knowledge credential sharing",
      "URL fragment-based key management",
      "Decryption keys never reach the server"
    ],
    impact: "Enables safer operational sharing with reduced long-term exposure",
    github: "#",
    demo: "https://dele.to",
    featured: false
  },
  {
    title: "MindSpace",
    description: "AI-powered mental wellness ecosystem with multi-factor tracking and cross-platform sync",
    complexity: 8,
    tech: ["MERN", "React Native", "Gemini AI", "Analytics"],
    highlights: [
      "AI-driven sentiment analysis of personal journals",
      "Multi-factor mood tracking",
      "Consistent experience across web and mobile"
    ],
    impact: "Improved user retention through meaningful insights",
    github: "#",
    demo: "#",
    featured: false
  },
  {
    title: "AIILP",
    description: "Academic Industry Internship Linkage Platform bridging Universities, Software Houses, and Applicants",
    complexity: 7,
    tech: ["React", "Supabase", "PostgreSQL", "RBAC"],
    highlights: [
      "Student/Guest Hub with CV creation",
      "University bulk onboarding via CSV parsing",
      "Real-time status tracking"
    ],
    impact: "Converted internship operations into predictable pipeline",
    github: "#",
    demo: "#",
    featured: false
  }
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={`p-8 rounded-2xl border transition-all hover:scale-[1.02] ${
        project.featured 
          ? 'bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/30' 
          : 'bg-white/5 border-white/10 hover:bg-white/10'
      }`}
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-2xl font-bold">{project.title}</h3>
        <div className="flex items-center gap-1">
          <Star size={16} className="text-yellow-400 fill-yellow-400" />
          <span className="text-sm text-gray-400">{project.complexity}/10</span>
        </div>
      </div>

      <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map((tech, techIndex) => (
          <span
            key={techIndex}
            className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm border border-purple-500/30"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mb-6">
        <h4 className="text-sm font-semibold text-purple-400 mb-2">Key Features:</h4>
        <ul className="space-y-1">
          {project.highlights.map((highlight, highlightIndex) => (
            <li key={highlightIndex} className="text-sm text-gray-400 flex items-start">
              <span className="text-purple-400 mr-2">•</span>
              {highlight}
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-6 p-4 bg-black/20 rounded-lg border-l-4 border-purple-500">
        <h4 className="text-sm font-semibold text-purple-400 mb-1">Impact:</h4>
        <p className="text-sm text-gray-300">{project.impact}</p>
      </div>

      <div className="flex gap-3">
        <a
          href={project.github}
          className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
        >
          <Github size={16} />
          <span className="text-sm">Code</span>
        </a>
        <a
          href={project.demo}
          className="flex items-center gap-2 px-4 py-2 bg-purple-500/20 rounded-lg hover:bg-purple-500/30 transition-colors border border-purple-500/30"
        >
          <ExternalLink size={16} />
          <span className="text-sm">Demo</span>
        </a>
      </div>
    </motion.div>
  );
};

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Mission-critical systems with zero-knowledge security primitives, 
            enterprise workflows, and AI-powered product experiences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold hover:scale-105 transition-transform">
            View All Projects
          </button>
        </motion.div>
      </div>
    </section>
  );
}
