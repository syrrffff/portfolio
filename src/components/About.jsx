import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Terminal, MapPin } from 'lucide-react';

const About = () => {

  return (
    <section
      id="about"
      className="relative bg-[#070B16] py-24 border-t border-blue-900/40 overflow-hidden"
    >
      {/* Efek cahaya halus di latar belakang */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-sm text-blue-400 mb-2">// ABOUT_ME</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Crafting Reliable Web Experiences
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Kolom Kiri: Bingkai Foto Profil (Cocok untuk PNG Transparan) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group w-72 sm:w-80">
              {/* Bingkai dekoratif miring di belakang */}
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-tr from-blue-600/40 via-cyan-500/20 to-transparent blur-md group-hover:blur-lg transition-all duration-500" />
              <div className="absolute inset-0 rounded-2xl border border-blue-500/30 translate-x-3 translate-y-3 transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2" />

              {/* Container Utama Foto */}
              <div className="relative rounded-2xl bg-gradient-to-b from-[#0D1736] to-[#0A1128] border border-blue-800/60 overflow-hidden pt-6 px-4 flex flex-col items-center shadow-2xl">
                
                {/* Gambar Profil Anda (Letakkan file profile.png di folder public/) */}
                <img
                  src="/pp1.png"
                  alt="Syrrfff Profile"
                  className="w-full h-80 object-cover object-top drop-shadow-[0_10px_20px_rgba(37,99,235,0.25)] transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </motion.div>

          {/* Kolom Kanan: Deskripsi & Keahlian */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 bg-[#0A1128] px-3 py-1.5 rounded-md border border-blue-900/50">
              <MapPin className="w-3.5 h-3.5 text-blue-400" />
              <span>Based in Bandung, Indonesia</span>
            </div>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Hi, I&apos;m <span className="text-white font-semibold">Syarif</span> — a Full-Stack Web Developer passionate about turning complex ideas into fast, secure, and user-friendly web applications.
            </p>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              From designing clean front-end interfaces with React to architecting robust back-end systems and REST APIs using Laravel, I focus on building digital products that solve real problems efficiently.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;