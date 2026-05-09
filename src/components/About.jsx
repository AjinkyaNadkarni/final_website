import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-20 relative z-10">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="glass p-8 md:p-12 rounded-3xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />
          
          <h2 className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-4">
            <span className="w-12 h-[2px] bg-blue-500 block"></span>
            About Me
          </h2>
          
          <div className="space-y-6 text-slate-300 text-lg leading-relaxed relative z-10">
            <p>
              I am a 10th grade student at <span className="text-blue-400 font-medium">Millennium National School in Pune</span>. 
              I have a genuine passion for exploring the intersection of technology and creativity, with specific interests in IoT, robotics, acting, and digital design.
            </p>
            <p>
              Through various opportunities provided by my school and institutions like MIT, I've been able to dive deep into my interests. 
              Whether it's building a lego robot for <span className="text-purple-400 font-medium">John Deere Inspire</span> to perform complex tasks, 
              or designing a more efficient sickle for farmers at <span className="text-purple-400 font-medium">Dassault STFE (Seed The Future Entrepreneurs)</span>, 
              I love tackling real-world problems.
            </p>
            <p>
              Beyond technology, I enjoy designing on digital platforms for fun, acting, and engaging in global discussions—this year, I'm proud to have been selected for MUN through my school.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
