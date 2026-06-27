import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Reveal from '../components/Reveal';
import { skills } from '../data/portfolioData';

const categories = ['All', 'Mobile', 'State Mgmt', 'Web', 'Language', 'Backend', 'Tools'];

const techIcons = {
  Flutter: '📱', Dart: '🎯', Firebase: '🔥', 'REST API': '🔗',
  GetX: '⚡', Provider: '🏪', Bloc: '🧱', Android: '🤖',
  Java: '☕', Kotlin: '🦺', 'React.js': '⚛️', JavaScript: '💛',
  TypeScript: '💙', 'Tailwind CSS': '🌊', HTML: '🌐', CSS: '🎨',
  Git: '🔀', GitHub: '🐙', Figma: '🎭',
};

function SkillBar({ skill, animate }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      layout
      className="glass rounded-xl p-4 hover:bg-white/10 transition-all duration-300 group"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">{techIcons[skill.name] || '💻'}</span>
          <span className="text-white font-semibold text-sm">{skill.name}</span>
        </div>
        <span className="text-purple-400 text-sm font-mono font-bold">{skill.level}%</span>
      </div>
      <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: animate ? `${skill.level}%` : 0 }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 }}
          className="h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
        />
      </div>
      <div className="mt-1">
        <span className="text-xs text-gray-600 font-mono">{skill.category}</span>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [active, setActive] = useState('All');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const filtered = active === 'All' ? skills : skills.filter(s => s.category === active);

  return (
    <section id="skills" className="section-padding bg-gray-950 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-3xl" />

      <div className="container-max relative z-10" ref={ref}>
        <Reveal className="text-center mb-12">
          <p className="text-purple-400 font-mono text-sm tracking-widest uppercase mb-3">My Stack</p>
          <h2 className="section-heading text-white">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-sub mx-auto text-center">
            Tools and technologies I use to bring ideas to life
          </p>
        </Reveal>

        {/* Filter Tabs */}
        <Reveal delay={0.1} className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map(cat => (
            <motion.button
              key={cat}
              onClick={() => setActive(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                active === cat
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/20'
                  : 'glass text-gray-400 hover:text-white'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </Reveal>

        {/* Skills Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((skill, i) => (
              <SkillBar key={skill.name} skill={skill} animate={inView} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* All Tech Tags */}
        <Reveal delay={0.2} className="mt-12">
          <div className="glass rounded-2xl p-6">
            <p className="text-gray-500 text-sm font-mono mb-4 text-center">// All Technologies</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {skills.map(skill => (
                <motion.span
                  key={skill.name}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm text-gray-300 hover:text-white hover:border-purple-500/40 hover:bg-purple-500/10 transition-all duration-200 cursor-default flex items-center gap-1.5"
                >
                  <span className="text-sm">{techIcons[skill.name] || '💻'}</span>
                  {skill.name}
                </motion.span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
