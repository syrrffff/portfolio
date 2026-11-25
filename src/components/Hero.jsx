import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Server, Database } from 'lucide-react';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden"
    >
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-700/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-indigo-900/25 rounded-full blur-[128px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-800/60 text-blue-400 font-mono text-xs sm:text-sm"
            >
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span>Available for Full-Stack Projects</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight"
            >
              Building Scalable{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-400">
                Full-Stack
              </span>{' '}
              Web Applications.
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed"
            >
              Hi, I'm <span className="text-white font-semibold">Syarif</span>. I architect end-to-end digital solutions—combining responsive React interfaces with robust Laravel & MySQL REST APIs, payment gateways, and self-hosted cloud infrastructure.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)]"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0A1128] hover:bg-blue-950/70 text-slate-200 border border-blue-800/60 font-mono text-sm transition-all"
              >
                Get In Touch
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Terminal Code Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="lg:col-span-5"
          >
            <div className="rounded-xl bg-[#0A1128]/90 border border-blue-800/50 shadow-[0_0_40px_rgba(15,23,42,0.9)] overflow-hidden">
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#070C1D] border-b border-blue-900/50">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="font-mono text-xs text-slate-400">developer.config.js</span>
              </div>

              {/* Code Content */}
              <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto">
                <p className="text-slate-500">// Full-Stack Architecture</p>
                <p>
                  <span className="text-blue-400">const</span>{' '}
                  <span className="text-sky-300">developer</span> = {'{'}
                </p>
                <p className="pl-4">
                  <span className="text-slate-300">role:</span>{' '}
                  <span className="text-emerald-400">'Full-Stack Developer'</span>,
                </p>
                <p className="pl-4">
                  <span className="text-slate-300">frontend:</span> [
                  <span className="text-emerald-400">'React'</span>,{' '}
                  <span className="text-emerald-400">'Vite'</span>,{' '}
                  <span className="text-emerald-400">'Tailwind'</span>],
                </p>
                <p className="pl-4">
                  <span className="text-slate-300">backend:</span> [
                  <span className="text-emerald-400">'Laravel'</span>,{' '}
                  <span className="text-emerald-400">'PHP'</span>,{' '}
                  <span className="text-emerald-400">'MySQL'</span>],
                </p>
                <p className="pl-4">
                  <span className="text-slate-300">integrations:</span> [
                  <span className="text-emerald-400">'Midtrans'</span>,{' '}
                  <span className="text-emerald-400">'Webhooks'</span>],
                </p>
                <p className="pl-4">
                  <span className="text-slate-300">infra:</span> [
                  <span className="text-emerald-400">'Linux'</span>,{' '}
                  <span className="text-emerald-400">'Cloudflare Tunnel'</span>,{' '}
                  <span className="text-emerald-400">'Vercel'</span>]
                </p>
                <p>{'};'}</p>

                <div className="mt-4 pt-4 border-t border-blue-900/40 flex items-center justify-between text-xs text-blue-400">
                  <span className="flex items-center gap-1.5">
                    <Code2 className="w-4 h-4" /> Frontend
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Server className="w-4 h-4" /> REST API
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Database className="w-4 h-4" /> MySQL
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;