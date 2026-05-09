import { motion } from 'framer-motion';
import { Tilt } from 'react-tilt';
import { Code2, Layout, Database, Server, Palette, Layers } from 'lucide-react';

const skills = [
  { name: 'React', icon: Code2, color: 'text-blue-400', shadow: 'shadow-blue-500/20' },
  { name: 'Next.js', icon: Layers, color: 'text-slate-200', shadow: 'shadow-slate-500/20' },
  { name: 'Node.js', icon: Server, color: 'text-green-400', shadow: 'shadow-green-500/20' },
  { name: 'MongoDB', icon: Database, color: 'text-green-500', shadow: 'shadow-green-500/20' },
  { name: 'Tailwind CSS', icon: Palette, color: 'text-cyan-400', shadow: 'shadow-cyan-500/20' },
  { name: 'GSAP', icon: Layout, color: 'text-green-300', shadow: 'shadow-green-500/20' },
];

const defaultOptions = {
  reverse:        false,  
  max:            25,     
  perspective:    1000,   
  scale:          1.05,    
  speed:          1000,   
  transition:     true,   
  axis:           null,   
  reset:          true,   
  easing:         "cubic-bezier(.03,.98,.52,.99)", 
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12 justify-center">
          <span className="w-12 h-[2px] bg-purple-500 block"></span>
          <h2 className="text-3xl md:text-4xl font-bold text-center">My Skills</h2>
          <span className="w-12 h-[2px] bg-purple-500 block"></span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Tilt options={defaultOptions}>
                  <div className={`glass p-8 rounded-2xl flex flex-col items-center justify-center gap-4 cursor-pointer hover:${skill.shadow} transition-shadow duration-300 border border-white/5 hover:border-white/10 group`}>
                    <Icon className={`w-12 h-12 ${skill.color} group-hover:scale-110 transition-transform duration-300`} />
                    <span className="font-medium text-lg tracking-wide">{skill.name}</span>
                  </div>
                </Tilt>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
