import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Layers } from 'lucide-react';
import Reveal from '../components/Reveal';
import { projects, personalInfo } from '../data/portfolioData';

const tabs = [
  { key: 'flutter', label: 'Flutter', emoji: '📱' },
  // { key: 'android', label: 'Android', emoji: '🤖' },
  { key: 'react', label: 'React.js', emoji: '⚛️' },
];

function ProjectCard({ project, index }) {
  const githubUrl = project.github && project.github !== '#' ? project.github : personalInfo.github;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="project-card group relative overflow-hidden"
    >
      {/* Gradient Top Border */}
      <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

      {/* Glow on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`} />

      <div className="relative z-10 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center text-2xl shadow-lg overflow-hidden p-1`}>
            {typeof project.icon === 'string' && project.icon.length <= 4 ? (
              <span className="leading-none">{project.icon}</span>
            ) : (
              <img
                src={project.icon}
                alt={project.title}
                className="w-full h-full object-cover rounded-lg"
              />
            )}
          </div>
          <div className="flex gap-2">
            <motion.a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-lg border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:border-white/20 transition-all"
              title="GitHub Repository"
            >
              <Github size={16} />
            </motion.a>
            {project.live && project.live !== '#' && (
              <motion.a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 rounded-lg border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:border-white/20 transition-all"
                title="Live Demo"
              >
                <ExternalLink size={16} />
              </motion.a>
            )}
          </div>
        </div>

        {/* Title & Desc */}
        <div>
          {project.live && project.live !== '#' ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition-colors hover:underline flex items-center gap-1.5">
                {project.title}
              </h3>
            </a>
          ) : (
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
              {project.title}
            </h3>
          )}
          <p className="text-gray-400 text-sm leading-relaxed">{project.description}</p>
        </div>

        {/* Highlights */}
        <div className="flex flex-wrap gap-2">
          {project.highlights.map(h => (
            <span
              key={h}
              className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-xs text-gray-300 font-mono"
            >
              ✓ {h}
            </span>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
          {project.tags.map(tag => (
            <span
              key={tag}
              className={`px-2.5 py-0.5 rounded-full text-xs font-medium bg-gradient-to-r ${project.color} bg-clip-text text-transparent border border-white/10`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState('flutter');
  const current = projects[activeTab];

  return (
    <section id="projects" className="section-padding bg-gray-950 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-3xl" />

      <div className="container-max relative z-10">
        <Reveal className="text-center mb-12">
          <p className="text-purple-400 font-mono text-sm tracking-widest uppercase mb-3">My Work</p>
          <h2 className="section-heading text-white">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-sub mx-auto text-center">
            Apps and websites I've built with passion and precision
          </p>
        </Reveal>

        {/* Tab Switcher */}
        <Reveal delay={0.1} className="flex justify-center mb-10">
          <div className="glass rounded-2xl p-1.5 flex gap-1 border border-white/5">
            {tabs.map(tab => (
              <motion.button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                whileTap={{ scale: 0.95 }}
                className={`relative px-6 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all duration-300 ${
                  activeTab === tab.key ? 'text-white' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {activeTab === tab.key && (
                  <motion.div
                    layoutId="tab-bg"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg shadow-purple-500/20"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab.emoji}</span>
                <span className="relative z-10">{tab.label}</span>
                <span className={`relative z-10 w-5 h-5 rounded-full text-xs flex items-center justify-center ${
                  activeTab === tab.key ? 'bg-white/20 text-white' : 'bg-white/5 text-gray-500'
                }`}>
                  {projects[tab.key].length}
                </span>
              </motion.button>
            ))}
          </div>
        </Reveal>

        {/* Project Cards */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {current.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View More */}
        <Reveal delay={0.3} className="text-center mt-10">
          <motion.a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 btn-ghost"
          >
            <Github size={18} />
            View All on GitHub
            <Layers size={16} />
          </motion.a>
        </Reveal>
      </div>
    </section>
  );
}
