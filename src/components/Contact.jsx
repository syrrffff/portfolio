import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Globe } from 'lucide-react';

const Contact = () => {
  const [emailHref, setEmailHref] = useState(
    'https://mail.google.com/mail/?view=cm&fs=1&to=syrfff460@gmail.com&su=Project%20Inquiry%20from%20Portfolio'
  );
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mobileCheck = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
    setIsMobile(mobileCheck);

    if (mobileCheck) {
      setEmailHref(
        'mailto:syrfff460@gmail.com?subject=Project%20Inquiry%20from%20Portfolio'
      );
    }
  }, []);

  return (
    <footer id="contact" className="bg-[#070B16] border-t border-blue-900/50 pt-20 pb-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <p className="font-mono text-sm text-blue-400">// LET'S_CONNECT</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Need a Full-Stack Developer?
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Whether you need a custom e-commerce platform, a secure Laravel REST API, or a modern React web application, feel free to reach out.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <a
              href={emailHref}
              target={isMobile ? undefined : '_blank'}
              rel={isMobile ? undefined : 'noopener noreferrer'}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all shadow-[0_0_20px_rgba(37,99,235,0.35)]"
            >
              <Mail className="w-4 h-4" />
              <span>Send an Email</span>
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0A1128] hover:bg-blue-950 text-slate-200 border border-blue-800/60 font-mono text-sm transition-all"
            >
              <svg
                className="w-4 h-4 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
              <span>GitHub</span>
            </a>
          </div>
        </motion.div>

        <div className="mt-16 pt-8 border-t border-blue-950 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div className="flex items-center gap-2 text-slate-400">
            <span>syrrfff.my.id</span>
          </div>
          <p>© {new Date().getFullYear()} Syrrfff. Built with React, Tailwind CSS & Framer Motion.</p>
          <div className="flex items-center gap-1 text-blue-400">
            <Globe className="w-3.5 h-3.5" />
            <span>Bandung, ID</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;