import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Download, ArrowDown, Smartphone,Youtube } from 'lucide-react';
import { useTypingEffect } from '../hooks';
import { personalInfo } from '../data/portfolioData';
import profileImage from "../images/ChatGPT Image Jul 24, 2026, 12_03_16 AM.png";
const roles = [
  'Flutter Developer',
  'Mobile App Developer',
  'Dart Expert',
  'React.js Developer',
  'UI/UX Enthusiast',
];

const FloatingOrb = ({ className, delay = 0 }) => (
  <motion.div
    animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
    transition={{ duration: 6, repeat: Infinity, delay, ease: 'easeInOut' }}
    className={`absolute rounded-full blur-2xl opacity-20 ${className}`}
  />
);

export default function Hero() {
  const typedText = useTypingEffect(roles, 80, 2000);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-gray-950">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute inset-0 bg-radial-glow" />

      {/* Floating Orbs */}
      <FloatingOrb className="w-[500px] h-[500px] bg-purple-600 -top-20 -right-20" delay={0} />
      <FloatingOrb className="w-[400px] h-[400px] bg-blue-600 -bottom-20 -left-20" delay={2} />
      <FloatingOrb className="w-[300px] h-[300px] bg-pink-600 top-1/2 right-1/4" delay={4} />

      {/* Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-purple-400/30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 4,
          }}
        />
      ))}

      <div className="container-max section-padding relative z-10 pt-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Available for Work
              </span>
            </motion.div>

            {/* Greeting */}
            <motion.div variants={itemVariants} className="space-y-2">
              <p className="text-gray-400 font-mono text-sm tracking-widest uppercase">
                👋 Hello, I'm
              </p>
              <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white leading-none">
                Narendra
                <br />
                <span className="gradient-text">Baviskar</span>
              </h1>
            </motion.div>

            {/* Typing Effect */}
            <motion.div variants={itemVariants} className="flex items-center gap-3">
              <div className="w-8 h-0.5 bg-purple-500" />
              <div className="flex items-center">
                <Smartphone size={18} className="text-purple-400 mr-2" />
                <span className="text-xl font-semibold text-gray-200 typing-cursor font-mono min-w-[220px]">
                  {typedText}
                </span>
              </div>
            </motion.div>

            {/* Bio */}
            <motion.p variants={itemVariants} className="text-gray-400 text-lg leading-relaxed max-w-xl">
              {personalInfo.bio}
            </motion.p>

            {/* Stats */}
            <motion.div variants={itemVariants} className="flex gap-8">
              {[
                { value: '5+', label: 'Years Exp.' },
                { value: '15+', label: 'Apps Built' },
                { value: '20K+', label: 'App Downloads' },
              ].map(stat => (
                <div key={stat.label}>
                  <p className="text-3xl font-black gradient-text">{stat.value}</p>
                  <p className="text-gray-500 text-sm">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
              <motion.a
                href="/Narendra_Baviskar_Resume.pdf"
                download="Narendra_Baviskar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center gap-2"
              >
                <Download size={16} />
                Download Resume
              </motion.a>
              <motion.button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-ghost flex items-center gap-2"
              >
                <Mail size={16} />
                Get In Touch
              </motion.button>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex items-center gap-3">
              {[
                { href: personalInfo.github, Icon: Github, label: 'GitHub' },
                { href: personalInfo.linkedin, Icon: Linkedin, label: 'LinkedIn' },
                { href: `mailto:${personalInfo.email}`, Icon: Mail, label: 'Email' },
                 { href: personalInfo.youtubeLink, Icon: Youtube, label: 'Youtube' },
              ].map(({ href, Icon, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2.5 rounded-xl border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:border-purple-500/50 hover:bg-purple-500/10 transition-all duration-200"
                  title={label}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Spinning ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'conic-gradient(from 0deg, transparent, #8b5cf6, transparent, #3b82f6, transparent)',
                  padding: '3px',
                }}
              >
                <div className="w-full h-full rounded-full bg-gray-950" />
              </motion.div>

              {/* Avatar container */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-gray-800"
                style={{ margin: '8px' }}
              >
                <div className="w-full h-full bg-gradient-to-br from-purple-900 via-gray-900 to-blue-900 flex items-center justify-center">
                  <div className="text-center">
                     <img
    src={profileImage}
    alt="Narendra Baviskar"
    className="w-full h-full object-cover"
  />
                  
                  </div>
                </div>
              </motion.div>

              {/* Floating badges */}
              {[
                { label: 'Flutter', emoji: '📱', pos: '-top-4 -right-4', delay: 0 },
                { label: 'Firebase', emoji: '🔥', pos: '-bottom-4 -left-4', delay: 1 },
                { label: 'React js', emoji: '⚛️', pos: 'top-1/2 -left-8', delay: 2 },
                { label: 'Dart', emoji: '⚛️', pos: 'top-1/4 -left-8', delay: 3 },
              ].map(({ label, emoji, pos, delay }) => (
                <motion.div
                  key={label}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay, ease: 'easeInOut' }}
                  className={`absolute ${pos} glass rounded-xl px-3 py-2 flex items-center gap-2 border border-white/10 shadow-xl`}
                >
                  <span>{emoji}</span>
                  <span className="text-xs font-semibold text-white">{label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-gray-600 text-xs font-mono tracking-widest uppercase">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown size={16} className="text-purple-400" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
