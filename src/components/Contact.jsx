import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Send, CheckCircle2, Copy, Check } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';
import { editorialEase, viewportConfig } from '../utils/motion';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-32 border-t border-neutral-200 bg-[#FBFBFD]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Simple, Strong Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.65, ease: editorialEase }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-black font-display mb-8 sm:mb-12 md:mb-16"
        >
          Contact
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-start">

          {/* Left Column: Heading, Channels */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportConfig}
                transition={{ duration: 0.75, delay: 0.1, ease: editorialEase }}
                className="text-[1.9rem] sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-black font-display mb-4 sm:mb-6 leading-tight"
              >
                Let's build something.
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportConfig}
                transition={{ duration: 0.7, delay: 0.18, ease: editorialEase }}
                className="text-[15px] sm:text-lg text-neutral-600 leading-relaxed max-w-lg mb-6 sm:mb-8 font-normal"
              >
                Reach out for frontend web development, interactive UI projects, or interface engineering discussions.
              </motion.p>

              {/* Direct Email Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportConfig}
                transition={{ duration: 0.7, delay: 0.24, ease: editorialEase }}
                className="p-4 sm:p-5 rounded-2xl border border-neutral-200 bg-white mb-5 sm:mb-6 flex items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <span className="text-xs text-neutral-500 block mb-0.5">Email</span>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-[13px] sm:text-sm font-semibold text-black font-mono hover:underline break-all sm:break-normal"
                  >
                    {personalInfo.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border border-neutral-200 text-neutral-700 hover:bg-neutral-100 active:scale-[0.96] transition-all shrink-0"
                  aria-label="Copy email address"
                  title="Copy email"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-black" /> : <Copy className="w-4 h-4" />}
                </button>
              </motion.div>

              {/* Social Channels */}
              <div className="space-y-2.5">
                <motion.a
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportConfig}
                  transition={{ duration: 0.6, delay: 0.3, ease: editorialEase }}
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between min-h-[48px] p-3.5 rounded-xl border border-neutral-200 bg-white hover:border-neutral-400 active:scale-[0.99] transition-all text-sm font-medium text-neutral-800"
                >
                  <div className="flex items-center gap-3">
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-neutral-400" />
                </motion.a>

                <motion.a
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportConfig}
                  transition={{ duration: 0.6, delay: 0.36, ease: editorialEase }}
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between min-h-[48px] p-3.5 rounded-xl border border-neutral-200 bg-white hover:border-neutral-400 active:scale-[0.99] transition-all text-sm font-medium text-neutral-800"
                >
                  <div className="flex items-center gap-3">
                    <LinkedinIcon className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-neutral-400" />
                </motion.a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-6 w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.75, delay: 0.2, ease: editorialEase }}
              className="p-5 sm:p-7 md:p-8 rounded-2xl border border-neutral-200 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.02)]"
            >

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 sm:py-12 flex flex-col items-center text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-neutral-100 text-black flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold text-black font-display mb-2">
                    Message Sent
                  </h4>
                  <p className="text-sm text-neutral-600 max-w-xs mb-6">
                    Thank you. I will review your message and get back to you.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', message: '' });
                    }}
                    className="inline-flex items-center min-h-[44px] px-4 text-xs font-semibold text-black underline hover:opacity-75"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewportConfig}
                    transition={{ duration: 0.6, delay: 0.26, ease: editorialEase }}
                  >
                    <label
                      htmlFor="name"
                      className="block text-xs font-medium text-neutral-700 mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50/50 text-black text-base sm:text-sm focus:outline-none focus:border-black transition-colors placeholder:text-neutral-400"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewportConfig}
                    transition={{ duration: 0.6, delay: 0.32, ease: editorialEase }}
                  >
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium text-neutral-700 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50/50 text-black text-base sm:text-sm focus:outline-none focus:border-black transition-colors placeholder:text-neutral-400"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewportConfig}
                    transition={{ duration: 0.6, delay: 0.38, ease: editorialEase }}
                  >
                    <label
                      htmlFor="message"
                      className="block text-xs font-medium text-neutral-700 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      placeholder="Write your message..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50/50 text-black text-base sm:text-sm focus:outline-none focus:border-black transition-colors resize-none placeholder:text-neutral-400"
                    />
                  </motion.div>

                  <motion.button
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewportConfig}
                    transition={{ duration: 0.6, delay: 0.44, ease: editorialEase }}
                    type="submit"
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-black text-white text-sm font-semibold tracking-wide hover:bg-neutral-800 active:scale-[0.99] transition-all shadow-sm"
                  >
                    <span>Send Message</span>
                    <Send className="w-3.5 h-3.5" />
                  </motion.button>
                </form>
              )}

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
