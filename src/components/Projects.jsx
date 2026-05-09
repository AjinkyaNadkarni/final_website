import { motion } from 'framer-motion';
import { Bot, Leaf, Globe } from 'lucide-react';

const projects = [
  {
    title: 'Lego Task Robot',
    event: 'John Deere Inspire',
    description: 'Built and programmed an autonomous Lego robot designed to perform various complex tasks accurately and efficiently.',
    icon: Bot,
    color: 'from-blue-500/20 to-cyan-500/20'
  },
  {
    title: 'Efficient Sickle',
    event: 'Dassault STFE',
    description: 'Designed a more ergonomic and efficient sickle to assist farmers, aiming to improve agricultural productivity.',
    icon: Leaf,
    color: 'from-green-500/20 to-emerald-500/20'
  },
  {
    title: 'MUN Delegate',
    event: 'Model United Nations',
    description: 'Selected to represent and debate global issues, enhancing skills in diplomacy, negotiation, and public speaking.',
    icon: Globe,
    color: 'from-purple-500/20 to-pink-500/20'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-16 justify-start">
          <h2 className="text-3xl md:text-4xl font-bold">Featured Projects</h2>
          <span className="w-24 h-[2px] bg-blue-500 block"></span>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group relative glass rounded-3xl overflow-hidden hover:-translate-y-2 transition-transform duration-500"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="p-8 relative z-10 h-full flex flex-col">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:border-white/20 transition-colors">
                    <Icon className="w-7 h-7 text-slate-200" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-blue-400 text-sm font-medium mb-4">{project.event}</p>
                  <p className="text-slate-400 leading-relaxed flex-grow">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
