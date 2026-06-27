import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import Reveal from '../components/Reveal';
import { experience } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-gray-900/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="container-max relative z-10">
        <Reveal className="text-center mb-16">
          <p className="text-purple-400 font-mono text-sm tracking-widest uppercase mb-3">Career Path</p>
          <h2 className="section-heading text-white">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-sub mx-auto text-center">My professional journey building mobile applications</p>
        </Reveal>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-purple-600 via-blue-600 to-transparent md:-translate-x-px" />

          <div className="space-y-12">
            {experience.map((exp, i) => (
              <Reveal key={exp.id} delay={i * 0.15}>
                <div className={`relative flex gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-start`}>
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-6 z-10">
                    <motion.div
                      whileInView={{ scale: [0, 1.3, 1] }}
                      transition={{ duration: 0.5 }}
                      viewport={{ once: true }}
                      className="w-4 h-4 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 border-2 border-gray-950 shadow-lg shadow-purple-500/50"
                    />
                  </div>

                  {/* Card — left / right alternating on desktop */}
                  <div className={`ml-12 md:ml-0 md:w-[45%] ${i % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="glass rounded-2xl p-6 space-y-4 border border-white/5 hover:border-purple-500/20 transition-all duration-300"
                    >
                      {/* Header */}
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                          <span className="shrink-0 px-3 py-1 rounded-full bg-purple-600/20 border border-purple-500/30 text-purple-300 text-xs font-mono">
                            #{String(i + 1).padStart(2, '0')}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <Briefcase size={14} className="text-purple-400" />
                          <span className="text-purple-300 font-semibold text-sm">{exp.company}</span>
                        </div>

                        <div className="flex flex-wrap gap-3 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Calendar size={12} />
                            {exp.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin size={12} />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      {/* Divider */}
                      <div className="h-px bg-white/5" />

                      {/* Description */}
                      <p className="text-gray-400 text-sm leading-relaxed">{exp.description}</p>

                      {/* Achievements */}
                      <div className="space-y-2">
                        {exp.achievements.map((a, j) => (
                          <motion.div
                            key={j}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: j * 0.1 }}
                            viewport={{ once: true }}
                            className="flex items-start gap-2"
                          >
                            <CheckCircle2 size={14} className="text-green-400 mt-0.5 shrink-0" />
                            <span className="text-gray-400 text-sm">{a}</span>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
