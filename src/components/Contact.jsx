import { motion } from 'framer-motion';
import { Phone, Mail, Github, Linkedin, Twitter } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass p-12 rounded-[2rem] relative overflow-hidden neon-border"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-purple-500/5" />
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 relative z-10">Let's Connect</h2>
          <p className="text-slate-400 mb-12 max-w-lg mx-auto relative z-10 text-lg">
            Whether you have a question, a project idea, or just want to say hi, my inbox is always open.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-12 relative z-10">
            <a 
              href="tel:+917768857868"
              className="flex items-center gap-3 px-6 py-4 glass rounded-2xl hover:bg-white/10 transition-colors"
            >
              <Phone className="text-blue-400 w-6 h-6" />
              <span className="text-lg font-medium tracking-wide">+91 7768857868</span>
            </a>
            
            <a 
              href="mailto:ajinkyanadkarni@gmail.com"
              className="flex items-center gap-3 px-6 py-4 glass rounded-2xl hover:bg-white/10 transition-colors"
            >
              <Mail className="text-purple-400 w-6 h-6" />
              <span className="text-lg font-medium tracking-wide">ajinkyanadkarni@gmail.com</span>
            </a>
          </div>

          <div className="flex items-center justify-center gap-6 relative z-10">
            {[
              { icon: Github, href: '#' },
              { icon: Linkedin, href: '#' },
              { icon: Twitter, href: '#' }
            ].map((social, idx) => {
              const Icon = social.icon;
              return (
                <a 
                  key={idx}
                  href={social.href}
                  className="w-12 h-12 rounded-full glass flex items-center justify-center hover:-translate-y-1 hover:bg-white/10 transition-all text-slate-300 hover:text-white"
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
