'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaLinkedinIn, FaWhatsapp, FaPhone, FaCopy, FaCheck } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { FiArrowUpRight } from 'react-icons/fi';

export default function ContactMe() {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (e, text, id) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }).catch((err) => {
      console.error('Failed to copy: ', err);
    });
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  const smallCards = [
    {
      id: 'linkedin',
      icon: <FaLinkedinIn className="text-xl" />,
      label: 'Connect on LinkedIn',
      value: '@mirshad-ahamed',
      copyValue: 'https://www.linkedin.com/in/mirshad-ahamed-bab963374/',
      href: 'https://www.linkedin.com/in/mirshad-ahamed-bab963374/',
      iconBg: 'bg-gradient-to-br from-blue-600/20 to-cyan-500/10 border border-blue-500/20 text-blue-400',
      hoverGlow: 'rgba(59, 130, 246, 0.15)',
      hoverText: 'group-hover:text-blue-400',
      hoverBorder: 'group-hover:border-blue-500/50',
      hoverBtnBg: 'group-hover:bg-blue-500/20',
    },
    {
      id: 'whatsapp',
      icon: <FaWhatsapp className="text-xl" />,
      label: 'Message on WhatsApp',
      value: '+94 76 395 8485',
      copyValue: '+94763958485',
      href: 'https://wa.me/+94763958485',
      iconBg: 'bg-gradient-to-br from-emerald-600/20 to-green-500/10 border border-emerald-500/20 text-emerald-400',
      hoverGlow: 'rgba(16, 185, 129, 0.15)',
      hoverText: 'group-hover:text-emerald-400',
      hoverBorder: 'group-hover:border-emerald-500/50',
      hoverBtnBg: 'group-hover:bg-emerald-500/20',
    },
    {
      id: 'phone',
      icon: <FaPhone className="text-lg" />,
      label: 'Call Directly',
      value: '+94 76 395 8485',
      copyValue: '+94763958485',
      href: 'tel:+94763958485',
      iconBg: 'bg-gradient-to-br from-purple-600/20 to-indigo-500/10 border border-purple-500/20 text-purple-400',
      hoverGlow: 'rgba(168, 85, 247, 0.15)',
      hoverText: 'group-hover:text-purple-400',
      hoverBorder: 'group-hover:border-purple-500/50',
      hoverBtnBg: 'group-hover:bg-purple-500/20',
    },
  ];

  return (
    <section className="bg-black text-white py-28 px-6 md:px-20 relative overflow-hidden">
      {/* Background Ambience & Grid */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Centered Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          
          {/* Large Email Tile */}
          <motion.a
            href="mailto:mirshadahamed135@gmail.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            onMouseMove={handleMouseMove}
            className="group md:col-span-2 relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/40 backdrop-blur-xl p-8 flex flex-col justify-between h-full min-h-[280px] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-500/10"
            style={{
              background: 'radial-gradient(800px circle at var(--mouse-x) var(--mouse-y), rgba(249, 115, 22, 0.15), transparent 40%)',
            }}
          >
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500/20 to-amber-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <HiOutlineMail className="text-3xl" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-tight">
                Got a project in mind?
              </h3>
              <p className="text-gray-400 max-w-md font-sans">
                Drop me an email and I'll get back to you within 24 hours. Let's create something impactful together.
              </p>
            </div>
            
            <div className="relative z-10 mt-8 flex items-center justify-between gap-4">
              <span className="text-base md:text-lg font-mono text-gray-300 group-hover:text-orange-400 transition-colors truncate">
                mirshadahamed135@gmail.com
              </span>
              <button
                onClick={(e) => handleCopy(e, 'mirshadahamed135@gmail.com', 'email')}
                className="shrink-0 p-3 rounded-xl bg-white/5 hover:bg-orange-500/20 border border-white/10 hover:border-orange-500/50 transition-all duration-300 group/btn"
                title="Copy email"
              >
                {copiedId === 'email' ? (
                  <FaCheck className="text-emerald-400" />
                ) : (
                  <FaCopy className="text-gray-400 group-hover/btn:text-orange-400" />
                )}
              </button>
            </div>
          </motion.a>

          {/* Availability Status Tile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onMouseMove={handleMouseMove}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/40 backdrop-blur-xl p-6 flex flex-col justify-between h-full min-h-[280px] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-500/10"
            style={{
              background: 'radial-gradient(800px circle at var(--mouse-x) var(--mouse-y), rgba(16, 185, 129, 0.15), transparent 40%)',
            }}
          >
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                </span>
                <span className="text-emerald-400 font-mono text-xs tracking-widest uppercase">Available</span>
              </div>
              <h4 className="text-white font-bold text-xl mb-2">Open to Work</h4>
              <p className="text-gray-400 text-sm leading-relaxed font-sans">
                Currently accepting new projects, freelance gigs, and full-time roles.
              </p>
            </div>
            <div className="relative z-10 mt-6 pt-6 border-t border-white/5 space-y-2">
              <div className="flex items-center gap-2 text-gray-500 text-xs font-mono">
                <span>🇱🇰</span>
                <span>Based in Sri Lanka</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500 text-xs font-mono">
                <span>🕒</span>
                <span>GMT +5:30</span>
              </div>
            </div>
          </motion.div>

          {/* Smaller Contact Tiles (LinkedIn, WhatsApp, Phone) */}
          {smallCards.map((card, index) => (
            <motion.a
              key={card.id}
              href={card.href}
              target={card.href.startsWith('http') ? '_blank' : undefined}
              rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              onMouseMove={handleMouseMove}
              className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/40 backdrop-blur-xl p-6 flex flex-col justify-between h-full min-h-[200px] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl`}
              style={{
                background: `radial-gradient(800px circle at var(--mouse-x) var(--mouse-y), ${card.hoverGlow}, transparent 40%)`,
              }}
            >
              <div className="flex items-start justify-between relative z-10">
                <div className={`w-12 h-12 rounded-xl ${card.iconBg} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                  {card.icon}
                </div>
                <FiArrowUpRight className="text-xl text-gray-600 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
              </div>
              
              <div className="relative z-10 mt-4">
                <p className="text-gray-500 text-xs font-mono tracking-wider uppercase mb-2">{card.label}</p>
                <p className={`text-white font-semibold text-lg truncate transition-colors duration-300 ${card.hoverText}`}>
                  {card.value}
                </p>
              </div>

              <div className="absolute bottom-6 right-6 z-20">
                <button
                  onClick={(e) => handleCopy(e, card.copyValue, card.id)}
                  className={`p-2.5 rounded-lg bg-white/5 border border-white/10 transition-all duration-300 ${card.hoverBtnBg} ${card.hoverBorder}`}
                  title="Copy to clipboard"
                >
                  {copiedId === card.id ? (
                    <FaCheck className="text-emerald-400 text-xs" />
                  ) : (
                    <FaCopy className="text-gray-400 group-hover:text-white text-xs" />
                  )}
                </button>
              </div>
            </motion.a>
          ))}

        </div>
      </div>
    </section>
  );
}