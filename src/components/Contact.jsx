import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Globe } from 'lucide-react';

const Contact = () => {
  const [emailHref, setEmailHref] = useState(
    'https://mail.google.com/mail/?view=cm&fs=1&to=syrfff460@gmail.com&su=Project%20Inquiry%20from%20Portfolio'
  );
  const [isMobile, setIsMobile] = useState(false);

  // Ganti nomor WA (gunakan format 62 tanpa tanda + atau 0) dan username IG Anda di sini
  const whatsappNumber = '6282249542358';
  const whatsappMessage = encodeURIComponent(
    'Halo, saya tertarik mendiskusikan project dari website portfolio syrrfff.my.id.'
  );
  const instagramUsername = 'syrrffff';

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
            {/* Email Button */}
            <a
              href={emailHref}
              target={isMobile ? undefined : '_blank'}
              rel={isMobile ? undefined : 'noopener noreferrer'}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all shadow-[0_0_20px_rgba(37,99,235,0.35)]"
            >
              <Mail className="w-4 h-4" />
              <span>Send an Email</span>
            </a>

            {/* WhatsApp Direct Link */}
            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0A1128] hover:bg-emerald-950/60 text-slate-200 hover:text-emerald-400 border border-blue-800/60 hover:border-emerald-500/50 font-mono text-sm transition-all"
            >
              <svg
                className="w-4 h-4 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.758.459 3.475 1.331 4.988L2 22l5.184-1.359a9.927 9.927 0 004.847 1.262h.004c5.515 0 9.969-4.454 9.969-9.969A9.936 9.936 0 0019.08 4.91 9.904 9.904 0 0012.031 2zm5.82 14.288c-.246.693-1.434 1.326-1.992 1.41-.514.077-1.164.109-1.878-.118-.434-.138-.991-.322-1.703-.629-2.996-1.293-4.953-4.309-5.103-4.509-.15-.2-1.219-1.622-1.219-3.094 0-1.472.771-2.196 1.045-2.496.274-.3.598-.375.797-.375.2 0 .399.002.573.011.184.009.43-.07.673.514.249.599.847 2.071.922 2.221.075.15.125.325.025.525-.1.2-.15.325-.299.5-.15.175-.314.391-.449.525-.15.149-.306.311-.131.611.175.3.777 1.281 1.668 2.075 1.146 1.022 2.112 1.339 2.411 1.489.3.15.474.125.649-.075.175-.2.748-.874.948-1.174.199-.3.399-.25.673-.15.274.1 1.745.824 2.044.974.299.15.499.225.573.35.075.124.075.723-.171 1.416z" />
              </svg>
              <span>WhatsApp</span>
            </a>

            {/* Instagram Direct Link */}
            <a
              href={`https://instagram.com/${instagramUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0A1128] hover:bg-pink-950/50 text-slate-200 hover:text-pink-400 border border-blue-800/60 hover:border-pink-500/50 font-mono text-sm transition-all"
            >
              <svg
                className="w-4 h-4 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              <span>Instagram</span>
            </a>

            {/* GitHub Link */}
            <a
              href="https://github.com/syrrffff"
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