import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen } from 'lucide-react';
import Reveal from '../components/Reveal';
import { education, certifications } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section-padding bg-gray-900/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="container-max relative z-10">
        <Reveal className="text-center mb-16">
          <p className="text-purple-400 font-mono text-sm tracking-widest uppercase mb-3">Background</p>
          <h2 className="section-heading text-white">
            Education & <span className="gradient-text">Certifications</span>
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education */}
          <div className="space-y-6">
            <Reveal>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-xl bg-purple-600/20 border border-purple-500/30">
                  <GraduationCap size={22} className="text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Education</h3>
              </div>
            </Reveal>

            {education.map((edu, i) => (
              <Reveal key={i} delay={i * 0.15}>
                <motion.div
                  whileHover={{ x: 4 }}
                  className="glass rounded-2xl p-6 border-l-2 border-purple-600 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <h4 className="text-white font-bold">{edu.degree}</h4>
                      <p className="text-purple-300 font-medium text-sm">{edu.field}</p>
                      <div className="flex items-center gap-2 text-gray-400 text-sm">
                        <BookOpen size={14} />
                        {edu.institution}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="px-3 py-1 rounded-lg bg-purple-600/20 border border-purple-500/30 text-purple-300 text-xs font-mono block mb-1">
                        {edu.grade}
                      </span>
                      <span className="text-gray-600 text-xs">{edu.duration}</span>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>

          {/* Certifications */}
          <div className="space-y-6">
            <Reveal>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-xl bg-blue-600/20 border border-blue-500/30">
                  <Award size={22} className="text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Certifications</h3>
              </div>
            </Reveal>

            {certifications.map((cert, i) => (
              <Reveal key={i} delay={i * 0.15}>
                <motion.div
                  whileHover={{ x: 4 }}
                  className="glass rounded-2xl p-5 border-l-2 border-blue-600 hover:bg-white/10 transition-all duration-300 flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/30 to-purple-600/30 border border-white/10 flex items-center justify-center text-2xl shrink-0">
                    {cert.icon}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-white font-semibold text-sm leading-tight">{cert.name}</h4>
                    <p className="text-gray-500 text-xs mt-1">{cert.issuer} · {cert.year}</p>
                  </div>
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                    className="shrink-0 text-yellow-400"
                  >
                    ⭐
                  </motion.div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
