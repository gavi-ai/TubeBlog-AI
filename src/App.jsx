import React, { useState, useEffect, useRef } from 'react';
import {
  Youtube, Copy, Check, Sparkles, Zap, FileText, Globe, Wand2,
  Twitter, Linkedin, FileDown, Bold, Italic, Type, Menu, X,
  PlayCircle, FileEdit, Languages, Upload, Sun, Moon
} from 'lucide-react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

import ReactMarkdown from 'react-markdown';

function MarkdownRenderer({ content }) {
  return (
    <ReactMarkdown
      components={{
        h1: ({ node, ...props }) => <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-6 leading-tight" {...props} />,
        h2: ({ node, ...props }) => <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mt-10 mb-4" {...props} />,
        h3: ({ node, ...props }) => <h3 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200 mt-8 mb-3" {...props} />,
        p: ({ node, ...props }) => <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed mb-6" {...props} />,
        ul: ({ node, ...props }) => <ul className="space-y-2 mb-6 ml-6 list-none" {...props} />,
        ol: ({ node, ...props }) => <ol className="space-y-2 mb-6 ml-6 list-decimal list-inside" {...props} />,
        li: ({ node, ...props }) => (
          <li className="text-zinc-700 dark:text-zinc-300 leading-relaxed relative pl-6 before:content-['•'] before:absolute before:left-0 before:text-indigo-600 dark:before:text-indigo-400 before:font-bold" {...props} />
        ),
        blockquote: ({ node, ...props }) => <blockquote className="border-l-4 border-indigo-500 dark:border-indigo-400 bg-indigo-50 dark:bg-indigo-900/20 pl-6 py-4 my-6 italic text-zinc-600 dark:text-zinc-400" {...props} />,
        strong: ({ node, ...props }) => <strong className="font-bold text-zinc-900 dark:text-zinc-50" {...props} />,
        em: ({ node, ...props }) => <em className="italic" {...props} />,
        a: ({ node, ...props }) => <a className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 underline" target="_blank" rel="noopener noreferrer" {...props} />
      }}
    >
      {content}
    </ReactMarkdown>
  );
}

function Toast({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      className="fixed top-6 right-6 z-50 bg-zinc-900 dark:bg-zinc-800 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 border border-zinc-700 dark:border-zinc-600"
    >
      <Sparkles className="w-5 h-5 text-indigo-400" />
      <span className="font-medium">{message}</span>
    </motion.div>
  );
}

function AnimatedSection({ children, className = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [blogContent, setBlogContent] = useState('');
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('');
  const [toast, setToast] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const statusMessages = [
    "📥 Downloading video metadata...",
    "🎤 Transcribing audio content...",
    "🧠 Analyzing key insights...",
    "✍️ Crafting engaging narrative...",
    "✨ Polishing final draft..."
  ];

  useEffect(() => {
    if (loading) {
      let currentStep = 0;
      const interval = setInterval(() => {
        currentStep = (currentStep + 1) % statusMessages.length;
        setStatusText(statusMessages[currentStep]);
        setProgress(((currentStep + 1) / statusMessages.length) * 100);
      }, 1800);
      return () => clearInterval(interval);
    }
  }, [loading]);

  const handleGenerate = async () => {
    if (!url.trim()) {
      setToast('Please enter a YouTube URL');
      return;
    }

    setLoading(true);
    setBlogContent('');
    setProgress(0);
    setStatusText(statusMessages[0]);

    try {
      const response = await fetch('https://gavi369.app.n8n.cloud/webhook-test/tube-blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videoUrl: url }),
      });

      if (!response.ok) throw new Error('Failed to generate blog post');

      const data = await response.json();
      setBlogContent(data.blogContent);
      setProgress(100);
    } catch (err) {
      setToast('Failed to generate blog. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(blogContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const showComingSoon = (feature) => {
    setToast(`${feature} coming soon! 🚀`);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 relative overflow-x-hidden transition-colors duration-300">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-40 dark:opacity-20" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(209 213 219 / 0.3) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-indigo-200/30 via-purple-200/30 to-pink-200/30 dark:from-indigo-900/20 dark:via-purple-900/20 dark:to-pink-900/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -80, 0], y: [0, 60, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-blue-200/30 via-cyan-200/30 to-teal-200/30 dark:from-blue-900/20 dark:via-cyan-900/20 dark:to-teal-900/20 rounded-full blur-3xl"
        />
      </div>

      <AnimatePresence>
        {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      </AnimatePresence>

      <nav className="sticky top-0 z-40 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl border-b border-gray-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
              TubeBlog
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 font-medium transition-colors">Features</a>
            <a href="#how-it-works" className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 font-medium transition-colors">How It Works</a>
            <a href="#pricing" className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 font-medium transition-colors">Pricing</a>
            <button
              onClick={toggleDarkMode}
              className="p-2 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button className="px-4 py-2 border border-gray-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-900 font-medium transition-colors">
              Sign In
            </button>
          </div>

          <div className="flex items-center gap-4 md:hidden">
            <button
              onClick={toggleDarkMode}
              className="p-2 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6 text-zinc-900 dark:text-zinc-100" /> : <Menu className="w-6 h-6 text-zinc-900 dark:text-zinc-100" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950"
            >
              <div className="px-6 py-4 space-y-3">
                <a href="#features" className="block text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 font-medium">Features</a>
                <a href="#how-it-works" className="block text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 font-medium">How It Works</a>
                <a href="#pricing" className="block text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 font-medium">Pricing</a>
                <button className="w-full px-4 py-2 border border-gray-300 dark:border-zinc-700 rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-900 text-zinc-900 dark:text-zinc-100 font-medium">Sign In</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <section className="relative pt-20 pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-zinc-900 dark:text-white">
              Turn YouTube Videos into
              <br />
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                Viral Blog Posts
              </span>
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-8">
              AI-powered content transformation. Paste a URL, get a perfectly formatted article in seconds.
            </p>
            <div className="flex items-center justify-center gap-4 text-sm text-zinc-500 dark:text-zinc-400 flex-wrap">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                <span>SEO Optimized</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                <span>AI Powered</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                <span>Instant Export</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-6xl mx-auto bg-white dark:bg-zinc-900 rounded-2xl border border-gray-200 dark:border-zinc-800 shadow-2xl overflow-hidden"
          >
            <div className="p-8 border-b border-gray-200 dark:border-zinc-800 bg-gradient-to-br from-gray-50 to-white dark:from-zinc-900 dark:to-zinc-950">
              <div className="flex flex-col md:flex-row items-center gap-4 mb-4">
                <div className="flex-1 w-full flex items-center gap-3 bg-white dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-xl px-4 py-4 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100 dark:focus-within:ring-indigo-900 transition-all">
                  <Youtube className="w-6 h-6 text-red-500 flex-shrink-0" />
                  <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && !loading && handleGenerate()}
                    placeholder="https://youtube.com/watch?v=..."
                    disabled={loading}
                    className="flex-1 bg-transparent border-0 focus:outline-none text-lg dark:text-white placeholder-gray-400 dark:placeholder-zinc-600"
                  />
                </div>
                <button
                  onClick={handleGenerate}
                  disabled={loading}
                  className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/30"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Generate</span>
                </button>
              </div>

              {loading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-600 dark:text-zinc-400 font-medium">{statusText}</span>
                    <span className="text-zinc-400 dark:text-zinc-500">{Math.round(progress)}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-indigo-600 to-purple-600"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </motion.div>
              )}
            </div>

            {blogContent && (
              <div className="p-8">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 pb-4 border-b border-gray-200 dark:border-zinc-800 gap-4">
                  <div className="flex items-center gap-2 flex-wrap">
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg transition-colors" title="Bold">
                      <Bold className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg transition-colors" title="Italic">
                      <Italic className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg transition-colors" title="Heading">
                      <Type className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
                    </button>
                    <div className="w-px h-6 bg-gray-300 dark:bg-zinc-700 mx-2 hidden md:block" />
                    <button onClick={handleCopy} className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-lg transition-colors text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      {copied ? <Check className="w-4 h-4 text-green-600 dark:text-green-400" /> : <Copy className="w-4 h-4" />}
                      <span>{copied ? 'Copied!' : 'Copy'}</span>
                    </button>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <button onClick={() => showComingSoon('PDF Export')} className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-800 rounded-lg transition-colors text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      <FileDown className="w-4 h-4" />
                      <span className="hidden sm:inline">Export PDF</span>
                    </button>
                    <button onClick={() => showComingSoon('Twitter Thread')} className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-800 rounded-lg transition-colors text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      <Twitter className="w-4 h-4" />
                      <span className="hidden sm:inline">Tweet</span>
                    </button>
                    <button onClick={() => showComingSoon('LinkedIn Post')} className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-800 rounded-lg transition-colors text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      <Linkedin className="w-4 h-4" />
                      <span className="hidden sm:inline">LinkedIn</span>
                    </button>
                  </div>
                </div>

                <article className="prose prose-lg dark:prose-invert max-w-none">
                  <MarkdownRenderer content={blogContent} />
                </article>
              </div>
            )}

            {!blogContent && !loading && (
              <div className="p-16 text-center">
                <FileText className="w-16 h-16 text-gray-300 dark:text-zinc-700 mx-auto mb-4" />
                <p className="text-zinc-500 dark:text-zinc-400">Your blog post will appear here</p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <section id="how-it-works" className="py-24 px-6 bg-gradient-to-b from-gray-50 to-white dark:from-zinc-950 dark:to-zinc-900">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-zinc-900 dark:text-white">How It Works</h2>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              Three simple steps to transform any YouTube video into a professional blog post
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: PlayCircle, title: 'Paste URL', desc: 'Drop any YouTube video link into the converter', step: '01' },
              { icon: Wand2, title: 'AI Processes', desc: 'Our AI transcribes, analyzes, and writes compelling content', step: '02' },
              { icon: FileEdit, title: 'Export & Share', desc: 'Download, copy, or publish directly to your platform', step: '03' }
            ].map((item, i) => (
              <AnimatedSection key={i}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="relative p-8 bg-white dark:bg-zinc-900 rounded-2xl border border-gray-200 dark:border-zinc-800 shadow-lg"
                >
                  <div className="absolute top-4 right-4 text-6xl font-bold text-gray-100 dark:text-zinc-800">{item.step}</div>
                  <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 to-purple-600 dark:from-indigo-500 dark:to-purple-500 rounded-xl flex items-center justify-center mb-6 relative z-10">
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-zinc-900 dark:text-white relative z-10">{item.title}</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 relative z-10">{item.desc}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-zinc-900 dark:text-white">Powerful Features</h2>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              Everything you need to create engaging content from videos
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Sparkles, title: 'SEO Optimized', desc: 'Automatically optimized for search engines with perfect heading hierarchy', color: 'from-indigo-500 to-purple-500' },
              { icon: Languages, title: 'Multi-Language', desc: 'Support for 50+ languages coming soon', badge: 'Soon', color: 'from-blue-500 to-cyan-500' },
              { icon: Upload, title: 'Auto-Publish', desc: 'One-click publishing to WordPress, Medium, and more', badge: 'Soon', color: 'from-pink-500 to-rose-500' },
              { icon: FileText, title: 'Smart Formatting', desc: 'Beautifully formatted markdown with proper structure', color: 'from-green-500 to-emerald-500' },
              { icon: Globe, title: 'Custom Styles', desc: 'Match your brand with customizable templates', badge: 'Soon', color: 'from-orange-500 to-amber-500' },
              { icon: Zap, title: 'Lightning Fast', desc: 'Get your blog post in under 30 seconds', color: 'from-violet-500 to-purple-500' }
            ].map((feature, i) => (
              <AnimatedSection key={i}>
                <motion.div
                  whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                  className="relative p-6 bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm h-full"
                >
                  {feature.badge && (
                    <span className="absolute top-4 right-4 px-2 py-1 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300 text-xs font-semibold rounded-md">
                      {feature.badge}
                    </span>
                  )}
                  <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center mb-4`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-zinc-900 dark:text-white">{feature.title}</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm">{feature.desc}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-zinc-900 dark:bg-black text-white py-16 px-6 border-t border-zinc-800 dark:border-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-6 h-6 text-indigo-400" />
                <span className="text-xl font-bold">TubeBlog</span>
              </div>
              <p className="text-zinc-400 text-sm">Transform videos into viral blog posts with AI</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <div className="space-y-2 text-sm text-zinc-400">
                <div><a href="#" className="hover:text-white transition-colors">Features</a></div>
                <div><a href="#" className="hover:text-white transition-colors">Pricing</a></div>
                <div><a href="#" className="hover:text-white transition-colors">API</a></div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <div className="space-y-2 text-sm text-zinc-400">
                <div><a href="#" className="hover:text-white transition-colors">About</a></div>
                <div><a href="#" className="hover:text-white transition-colors">Blog</a></div>
                <div><a href="#" className="hover:text-white transition-colors">Careers</a></div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <div className="space-y-2 text-sm text-zinc-400">
                <div><a href="#" className="hover:text-white transition-colors">Privacy</a></div>
                <div><a href="#" className="hover:text-white transition-colors">Terms</a></div>
                <div><a href="#" className="hover:text-white transition-colors">Security</a></div>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-zinc-800 dark:border-zinc-900 text-center text-zinc-500 text-sm">
            <p>© 2025 TubeBlog. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
