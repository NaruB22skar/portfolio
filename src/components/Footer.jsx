import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart, Code2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 border-t border-white/5 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
              <Code2 size={16} className="text-white" />
            </div>
            <span className="font-mono font-bold text-white text-sm">
              NB<span className="text-purple-400">.</span>dev
            </span>
          </motion.div>

          {/* Credit */}
          <p className="text-gray-600 text-sm flex items-center gap-1.5">
            © {year} Narendra Baviskar · Built with
            <Heart size={12} className="text-pink-500 fill-pink-500" />
            using React & Tailwind
          </p>

          {/* Social */}
          <div className="flex gap-3">
            {[
              { href: personalInfo.github, Icon: Github },
              { href: personalInfo.linkedin, Icon: Linkedin },
              { href: `mailto:${personalInfo.email}`, Icon: Mail },
            ].map(({ href, Icon }, i) => (
              <motion.a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -2 }}
                className="p-2 rounded-lg border border-white/5 bg-white/5 text-gray-500 hover:text-white hover:border-purple-500/30 transition-all"
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
