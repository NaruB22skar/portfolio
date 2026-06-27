import { motion } from 'framer-motion';
import { MapPin, Mail, Github, Linkedin, Coffee, Zap, Heart } from 'lucide-react';
import Reveal from '../components/Reveal';
import { personalInfo } from '../data/portfolioData';

const highlights = [
  { icon: Coffee, label: '3+ Years', sub: 'of Coding', color: 'text-orange-400' },
  { icon: Zap, label: '15+ Apps', sub: 'Published', color: 'text-yellow-400' },
  { icon: Heart, label: '200K+', sub: 'Downloads', color: 'text-pink-400' },
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-gray-900/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="container-max relative z-10">
        {/* Heading */}
        <Reveal className="text-center mb-16">
          <p className="text-purple-400 font-mono text-sm tracking-widest uppercase mb-3">Get to Know</p>
          <h2 className="section-heading text-white">
            About <span className="gradient-text">Me</span>
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <Reveal direction="left" className="space-y-6">
            <div className="glass rounded-2xl p-8 space-y-4">
              <h3 className="text-2xl font-bold text-white">
                Building the future, <span className="text-purple-400">one app at a time</span>
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Hi! I'm Narendra, a passionate Flutter Developer based in India with 3+ years of experience crafting high-performance mobile applications. I specialize in building pixel-perfect UIs with Flutter/Dart and connecting them to scalable backends via Firebase and REST APIs.
              </p>
              <p className="text-gray-400 leading-relaxed">
                My journey started with native Android development, which gave me deep insight into mobile platforms. I transitioned to Flutter to leverage cross-platform capabilities without compromising on performance or visual quality.
              </p>
              <p className="text-gray-400 leading-relaxed">
                When I'm not coding apps, I explore React.js to build web experiences, contribute to open-source projects, and stay up-to-date with the latest in mobile tech.
              </p>
            </div>

            {/* Contact details */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { Icon: MapPin, label: 'India', sub: 'Location' },
                { Icon: Mail, label: personalInfo.email, sub: 'Email', href: `mailto:${personalInfo.email}` },
                { Icon: Github, label: 'GitHub', sub: 'Profile', href: personalInfo.github },
                { Icon: Linkedin, label: 'LinkedIn', sub: 'Profile', href: personalInfo.linkedin },
              ].map(({ Icon, label, sub, href }) => (
                <a
                  key={sub}
                  href={href || '#'}
                  target={href ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="glass rounded-xl p-4 flex items-center gap-3 hover:bg-white/10 transition-all duration-200 group"
                >
                  <div className="p-2 rounded-lg bg-purple-600/20 group-hover:bg-purple-600/30 transition-colors">
                    <Icon size={16} className="text-purple-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500">{sub}</p>
                    <p className="text-sm text-gray-200 font-medium truncate">{label}</p>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>

          {/* Right */}
          <Reveal direction="right" className="space-y-6">
            {/* Highlight Stats */}
            <div className="grid grid-cols-3 gap-4">
              {highlights.map(({ icon: Icon, label, sub, color }) => (
                <motion.div
                  key={label}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="glass rounded-2xl p-6 text-center space-y-2"
                >
                  <Icon size={28} className={color} />
                  <p className="text-2xl font-black text-white">{label}</p>
                  <p className="text-gray-500 text-sm">{sub}</p>
                </motion.div>
              ))}
            </div>

            {/* What I love */}
            <div className="glass rounded-2xl p-6 space-y-4">
              <h4 className="font-bold text-white text-lg">What I Love Building</h4>
              <div className="space-y-3">
                {[
                  { emoji: '📱', title: 'Mobile Apps', desc: 'Cross-platform Flutter apps for iOS & Android' },
                  { emoji: '🎨', title: 'Beautiful UIs', desc: 'Pixel-perfect designs that delight users' },
                  { emoji: '⚡', title: 'Performance', desc: 'Apps that are fast, smooth, and reliable' },
                  { emoji: '🔗', title: 'Integrations', desc: 'Firebase, REST APIs, payment gateways' },
                ].map(({ emoji, title, desc }) => (
                  <div key={title} className="flex items-start gap-3">
                    <span className="text-2xl">{emoji}</span>
                    <div>
                      <p className="text-white font-semibold text-sm">{title}</p>
                      <p className="text-gray-500 text-xs">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Availability */}
            <motion.div
              animate={{ boxShadow: ['0 0 0 0 rgba(139,92,246,0)', '0 0 0 12px rgba(139,92,246,0.1)', '0 0 0 0 rgba(139,92,246,0)'] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="glass rounded-2xl p-5 border border-green-500/20 flex items-center gap-4"
            >
              <div className="relative">
                <div className="w-4 h-4 rounded-full bg-green-400" />
                <div className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-50" />
              </div>
              <div>
                <p className="text-white font-semibold">Open to Opportunities</p>
                <p className="text-gray-500 text-sm">Available for freelance & full-time roles</p>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
