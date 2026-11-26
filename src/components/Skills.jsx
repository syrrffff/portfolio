import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Wrench } from 'lucide-react';

const Skills = () => {
  const skillGroups = [
    {
      title: 'Frontend Development',
      icon: <Layout className="w-6 h-6 text-blue-400" />,
      skills: ['Css','Bootstrap', 'React.js', 'Vite', 'JavaScript (ES6+)', 'Tailwind CSS', 'Responsive UI/UX', 'Framer Motion'],
    },
    {
      title: 'Backend & Database',
      icon: <Server className="w-6 h-6 text-blue-400" />,
      skills: ['Laravel','CodeIgniter', 'PHP 8+', 'MySQL', 'RESTful APIs', 'Webhook Handlers', 'Authentication & Security'],
    },
    {
      title: 'DevOps & Integrations',
      icon: <Wrench className="w-6 h-6 text-blue-400" />,
      skills: ['Cloudflare Tunnels & DNS', 'Vercel Deployment', 'Linux / Termux Server', 'Midtrans Payment API', 'Biteship Logistics API', 'Git & GitHub'],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-[#070B16] border-y border-blue-950/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-sm text-blue-400 mb-2">// TECH_STACK</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Core Technologies</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="p-6 rounded-xl bg-[#0A1128]/70 border border-blue-900/50 hover:border-blue-500/60 transition-all group"
            >
              <div className="w-12 h-12 rounded-lg bg-blue-950/80 border border-blue-800/50 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                {group.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-xs font-mono rounded-md bg-[#050810] text-blue-300 border border-blue-900/60"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;