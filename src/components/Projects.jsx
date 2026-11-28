import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  Server,
  ShoppingBag,
  Gamepad2,
  Layers,
  ChevronLeft,
  ChevronRight,
  Code2,
} from 'lucide-react';

const Projects = () => {
  const sliderRef = useRef(null);

  const projects = [
    {
      title: 'Fashion E-Commerce & Admin System',
      category: 'Full-Stack Web Application',
      description:
        'A complete online fashion storefront and administrative dashboard. Features real-time checkout with Midtrans payment gateway, automated shipping tracking via Biteship webhooks, and a self-hosted Laravel REST API.',
      tech: ['React', 'Vite', 'Tailwind CSS', 'Laravel', 'MySQL', 'Midtrans', 'Biteship'],
      liveUrl: 'https://rifffashion.vercel.app',
    //   apiUrl: 'https://api.syrrfff.my.id',
      icon: <ShoppingBag className="w-6 h-6 text-blue-400" />,
    },
    {
      title: 'Interactive Web Games Portal',
      category: 'Frontend & Interactive UI',
      description:
        'A browser-based web gaming platform engineered for smooth performance across mobile, tablet, and desktop viewports. Built with modular React components and deployed on Vercel under a custom Cloudflare subdomain.',
      tech: ['React', 'JavaScript', 'CSS3', 'Vercel', 'Cloudflare DNS'],
      liveUrl: 'https://games.syrrfff.my.id',
      icon: <Gamepad2 className="w-6 h-6 text-blue-400" />,
    },
    {
      title: 'Restaurant Ordering & POS API',
      category: 'Backend Architecture',
      description:
        'Dedicated RESTful backend service designed for restaurant menu management, order processing, and kitchen status tracking powered by Laravel and MySQL.',
      tech: ['Laravel', 'PHP', 'MySQL', 'REST API', 'Cloudflare Tunnel'],
      liveUrl: 'https://syrrfff.my.id',
      icon: <Layers className="w-6 h-6 text-blue-400" />,
    },
    {
      title: 'Company Profile',
      category: 'Frontend Architecture',
      description:
        'Modern hydro-tech company profile built with React, Vite, and Tailwind CSS to showcase submersible pump engineering services, commercial client portfolios, and interactive field maintenance galleries.',
      tech: ['React', 'Tailwind CSS'],
      liveUrl: 'https://company.syrrfff.my.id',
      icon: <Code2 className="w-6 h-6 text-blue-400" />,
    },{
      title: 'Personal Developer Portfolio',
      category: 'Frontend Architecture',
      description:
        'Modern dark-themed developer portfolio built with React, Tailwind CSS, and Framer Motion to showcase full-stack engineering architectures and live deployments.',
      tech: ['React', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
      liveUrl: 'https://syrrfff.my.id',
      icon: <Code2 className="w-6 h-6 text-blue-400" />,
    },
  ];

  // Fungsi untuk menggeser slider ke kiri atau kanan
  const slide = (direction) => {
    if (sliderRef.current) {
      const { clientWidth } = sliderRef.current;
      const scrollAmount = direction === 'left' ? -clientWidth * 0.8 : clientWidth * 0.8;
      sliderRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Navigation Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6"
        >
          <div>
            <p className="font-mono text-sm text-blue-400 mb-2">// SELECTED_WORKS</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Featured Projects</h2>
            <p className="text-slate-400 mt-3 max-w-xl">
              Production applications and architectures I have engineered, deployed, and maintained. Slide or use arrows to explore all builds.
            </p>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center gap-3 self-start sm:self-end">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => slide('left')}
              aria-label="Previous Project"
              className="p-3 rounded-lg bg-[#0A1128] hover:bg-blue-600/20 text-slate-300 hover:text-blue-400 border border-blue-800/60 hover:border-blue-500 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => slide('right')}
              aria-label="Next Project"
              className="p-3 rounded-lg bg-[#0A1128] hover:bg-blue-600/20 text-slate-300 hover:text-blue-400 border border-blue-800/60 hover:border-blue-500 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>

        {/* Horizontal Carousel Container */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 pt-2 no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
              whileHover={{ y: -6 }}
              className="snap-start shrink-0 w-[85vw] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex flex-col justify-between rounded-xl bg-[#0A1128]/80 border border-blue-900/60 hover:border-blue-500/80 transition-colors duration-300 p-6 shadow-lg"
            >
              <div>
                {/* Card Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-lg bg-blue-950/90 border border-blue-800/50">
                    {project.icon}
                  </div>
                  <span className="font-mono text-xs text-blue-400 bg-blue-950/60 px-2.5 py-1 rounded border border-blue-800/40">
                    {project.category}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div>
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="text-xs font-mono px-2.5 py-0.5 rounded bg-[#050810] text-slate-300 border border-blue-900/50"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Direct Links */}
                <div className="pt-4 border-t border-blue-900/50 flex items-center gap-3">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  {project.apiUrl && (
                    <a
                      href={project.apiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="API Endpoint"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#050810] hover:bg-blue-950 text-blue-400 border border-blue-800/60 text-xs font-mono transition-colors"
                    >
                      <Server className="w-4 h-4" />
                      <span>API</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;