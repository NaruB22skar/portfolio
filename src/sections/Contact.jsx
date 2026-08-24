import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, MapPin, Phone, Download, Youtube } from 'lucide-react';
import Reveal from '../components/Reveal';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/narendrabaviskar9@gmail.com", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          _replyto: form.email,
          _subject: `Portfolio Contact: ${form.subject}`,
          _cc: "narendrab22kar9@gmail.com",
          message: `Name: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\n\nMessage:\n${form.message}`,
        })
      });

      if (response.ok) {
        setSent(true);
      } else {
        window.location.href = `mailto:narendrabaviskar9@gmail.com,narendrab22kar9@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
        setSent(true);
      }
    } catch (error) {
      console.error('Failed to submit form:', error);
      window.location.href = `mailto:narendrabaviskar9@gmail.com,narendrab22kar9@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
      setSent(true);
    } finally {
      setSending(false);
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSent(false), 5000);
    }
  };

  const contactLinks = [
    { Icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}`, color: 'from-pink-600 to-rose-600' },
    { Icon: Github, label: 'GitHub', value: 'NaruB22skar/portfolio', href: personalInfo.github, color: 'from-gray-600 to-gray-700' },
    { Icon: Linkedin, label: 'LinkedIn', value: 'narendra-baviskar', href: personalInfo.linkedin, color: 'from-blue-600 to-blue-700' },
    { Icon: Youtube, label: 'YouTube', value: 'NB_Investment_Hub', href: personalInfo.youtubeLink,  color: 'from-red-600 to-red-700' },
    { Icon: MapPin, label: 'Location', value: 'India (Remote Ready)', href: null, color: 'from-green-600 to-teal-600' },
  ];

  return (
    <section id="contact" className="section-padding bg-gray-950 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-600/5 rounded-full blur-3xl" />

      <div className="container-max relative z-10">
        <Reveal className="text-center mb-16">
          <p className="text-purple-400 font-mono text-sm tracking-widest uppercase mb-3">Get In Touch</p>
          <h2 className="section-heading text-white">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="section-sub mx-auto text-center">
            Have a project in mind? Let's build something amazing together.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left Info — 2 cols */}
          <div className="lg:col-span-2 space-y-6">
            <Reveal className="space-y-4">
              <h3 className="text-xl font-bold text-white">Say Hello 👋</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                I'm always excited to discuss new projects, creative ideas, or opportunities to be part of your vision. Drop me a message!
              </p>
            </Reveal>

            <div className="space-y-3">
              {contactLinks.map(({ Icon, label, value, href, color }, i) => (
                <Reveal key={label} delay={i * 0.1}>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass rounded-xl p-4 flex items-center gap-4 hover:bg-white/10 transition-all duration-200 group block"
                    >
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shrink-0`}>
                        <Icon size={18} className="text-white" />
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs">{label}</p>
                        <p className="text-gray-200 text-sm font-medium group-hover:text-white transition-colors">{value}</p>
                      </div>
                    </a>
                  ) : (
                    <div className="glass rounded-xl p-4 flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shrink-0`}>
                        <Icon size={18} className="text-white" />
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs">{label}</p>
                        <p className="text-gray-200 text-sm font-medium">{value}</p>
                      </div>
                    </div>
                  )}
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.4}>
              <motion.a
                href="/Narendra_Baviskar_Resume.pdf"
                download="Narendra_Baviskar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary flex items-center justify-center gap-2 w-full"
              >
                <Download size={16} />
                Download Resume
              </motion.a>
            </Reveal>
            
          </div>

          {/* Right Form — 3 cols */}
          <Reveal direction="right" className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { key: 'name', label: 'Your Name', type: 'text', placeholder: 'John Doe' },
                  { key: 'email', label: 'Email Address', type: 'email', placeholder: 'john@example.com' },
                ].map(field => (
                  <div key={field.key}>
                    <label className="block text-gray-400 text-sm mb-2">{field.label}</label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      value={form[field.key]}
                      onChange={e => setForm(p => ({ ...p, [field.key]: e.target.value }))}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/60 focus:bg-white/8 transition-all duration-200 text-sm"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-gray-400 text-sm mb-2">Subject</label>
                <input
                  type="text"
                  placeholder="Project Collaboration"
                  value={form.subject}
                  onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/60 transition-all duration-200 text-sm"
                />
              </div>

              <div>
                <label className="block text-gray-400 text-sm mb-2">Message</label>
                <textarea
                  rows={5}
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/60 transition-all duration-200 text-sm resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={sending || sent}
                className={`w-full py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
                  sent
                    ? 'bg-green-600/20 border border-green-500/30 text-green-400'
                    : 'btn-primary'
                }`}
              >
                {sent ? (
                  <>✅ Message Sent!</>
                ) : sending ? (
                  <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>
                ) : (
                  <><Send size={16} /> Send Message</>
                )}
              </motion.button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
