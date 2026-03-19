'use client';

import { motion } from 'framer-motion';
import { 
  Code, 
  Server, 
  Database, 
  Smartphone, 
  Cloud, 
  Shield,
  Cpu,
  Globe
} from 'lucide-react';

const techCategories = [
  {
    title: "Frontend",
    icon: Code,
    color: "from-blue-500 to-cyan-500",
    technologies: [
      { name: "React.js", level: 95, desc: "Core framework expertise" },
      { name: "Next.js", level: 90, desc: "Full-stack React framework" },
      { name: "TypeScript", level: 88, desc: "Type-safe development" },
      { name: "Tailwind CSS", level: 92, desc: "Utility-first styling" }
    ]
  },
  {
    title: "Backend",
    icon: Server,
    color: "from-green-500 to-emerald-500",
    technologies: [
      { name: "Node.js", level: 90, desc: "Server-side JavaScript" },
      { name: "Express.js", level: 85, desc: "Web application framework" },
      { name: "PHP/Laravel", level: 82, desc: "Enterprise PHP development" },
      { name: "Python", level: 78, desc: "AI/ML integration" }
    ]
  },
  {
    title: "Mobile",
    icon: Smartphone,
    color: "from-purple-500 to-pink-500",
    technologies: [
      { name: "React Native", level: 88, desc: "Cross-platform mobile" },
      { name: "Flutter", level: 85, desc: "Native cross-platform" },
      { name: "Expo", level: 80, desc: "React Native platform" },
      { name: "Dart", level: 75, desc: "Flutter language" }
    ]
  },
  {
    title: "Database",
    icon: Database,
    color: "from-orange-500 to-red-500",
    technologies: [
      { name: "PostgreSQL", level: 90, desc: "Relational database" },
      { name: "MongoDB", level: 85, desc: "NoSQL database" },
      { name: "Supabase", level: 88, desc: "Backend-as-a-service" },
      { name: "Redis", level: 80, desc: "In-memory caching" }
    ]
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    color: "from-sky-500 to-blue-500",
    technologies: [
      { name: "AWS", level: 85, desc: "Cloud infrastructure" },
      { name: "Docker", level: 82, desc: "Containerization" },
      { name: "CI/CD", level: 80, desc: "Automated deployment" },
      { name: "Nginx", level: 78, desc: "Web server" }
    ]
  },
  {
    title: "Security & AI",
    icon: Shield,
    color: "from-red-500 to-pink-500",
    technologies: [
      { name: "Web Crypto API", level: 85, desc: "Client-side encryption" },
      { name: "AES-256-GCM", level: 82, desc: "Encryption standard" },
      { name: "Gemini AI", level: 80, desc: "Google AI integration" },
      { name: "Zero-Knowledge", level: 78, desc: "Privacy-preserving protocols" }
    ]
  }
];

const TechCard = ({ category, index }: { category: typeof techCategories[0]; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 transition-all group"
    >
      <div className="flex items-center gap-4 mb-6">
        <div className={`p-3 bg-gradient-to-br ${category.color} rounded-xl`}>
          <category.icon size={24} className="text-white" />
        </div>
        <h3 className="text-xl font-bold">{category.title}</h3>
      </div>

      <div className="space-y-4">
        {category.technologies.map((tech, techIndex) => (
          <div key={techIndex} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-medium">{tech.name}</span>
              <span className="text-sm text-gray-400">{tech.level}%</span>
            </div>
            <div className="w-full bg-black/30 rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${tech.level}%` }}
                transition={{ duration: 1, delay: index * 0.1 + techIndex * 0.1 }}
                viewport={{ once: true }}
                className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
              />
            </div>
            <p className="text-xs text-gray-400">{tech.desc}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default function TechStack() {
  const coreTech = [
    { icon: Code, name: "Full-Stack", desc: "End-to-end development" },
    { icon: Cpu, name: "Performance", desc: "Optimized solutions" },
    { icon: Globe, name: "Scalable", desc: "Enterprise-grade architecture" },
    { icon: Shield, name: "Security", desc: "Zero-knowledge protocols" }
  ];

  return (
    <section id="tech" className="py-20 px-6 bg-black/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Technical Expertise
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive technology stack spanning web, mobile, desktop, and enterprise systems
          </p>
        </motion.div>

        {/* Core Principles */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {coreTech.map((item, index) => (
            <div
              key={index}
              className="text-center p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl border border-purple-500/30"
            >
              <item.icon size={32} className="mx-auto mb-3 text-purple-400" />
              <h3 className="font-bold mb-2">{item.name}</h3>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* Tech Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {techCategories.map((category, index) => (
            <TechCard key={index} category={category} index={index} />
          ))}
        </div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="p-8 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl border border-purple-500/30">
            <h3 className="text-2xl font-bold mb-4">Additional Expertise</h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {[
                "REST APIs", "GraphQL", "Microservices", "Socket.IO",
                "Real-time Systems", "Role-based Access", "Audit Trails",
                "State Management", "Testing", "Performance Optimization"
              ].map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-white/10 rounded-full text-sm border border-white/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
