'use client';

import { useState } from 'react';
import { Layout, Palette, Zap, BarChart3, ArrowRight, Star, Check, Menu, X, MousePointer, Globe, Cloud } from 'lucide-react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const features = [
    { icon: Layout, title: 'Drag & Drop Builder', desc: 'Intuitive editor anyone can use' },
    { icon: Palette, title: '100+ Templates', desc: 'Start with proven designs' },
    { icon: Zap, title: 'AI Writing Assistant', desc: 'Generate copy in seconds' },
    { icon: BarChart3, title: 'Analytics Built-in', desc: 'Track conversions easily' },
  ];

  const templates = [
    { name: 'SaaS Startup', category: 'Business', color: 'from-blue-500 to-purple-500' },
    { name: 'Portfolio', category: 'Creative', color: 'from-orange-500 to-red-500' },
    { name: 'Product Launch', category: 'Marketing', color: 'from-green-500 to-teal-500' },
    { name: 'Course & Edu', category: 'Education', color: 'from-pink-500 to-rose-500' },
  ];

  const testimonials = [
    { name: 'David Park', role: 'Startup Founder', text: 'Launched my landing page in 30 minutes. Incredible!', avatar: 'DP' },
    { name: 'Lisa Chen', role: 'Freelancer', text: 'Clients are impressed. This tool is a game changer.', avatar: 'LC' },
    { name: 'Tom Wilson', role: 'Marketer', text: 'My conversion rate doubled after redesigning with this.', avatar: 'TW' },
  ];

  const steps = [
    { num: '1', title: 'Choose a template', desc: 'Start with one of our 100+ professionally designed templates' },
    { num: '2', title: 'Customize easily', desc: 'Drag, drop, and edit without any coding knowledge' },
    { num: '3', title: 'Publish instantly', desc: 'Launch to your custom domain with one click' },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">LandingIQ</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-300 hover:text-white transition">Features</a>
              <a href="#templates" className="text-gray-300 hover:text-white transition">Templates</a>
              <a href="#pricing" className="text-gray-300 hover:text-white transition">Pricing</a>
              <button className="bg-white text-black px-4 py-2 rounded-full font-medium hover:bg-gray-200 transition">
                Start Building
              </button>
            </div>

            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-black border-t border-white/10">
            <div className="px-4 py-4 space-y-3">
              <a href="#features" className="block text-gray-300">Features</a>
              <a href="#templates" className="block text-gray-300">Templates</a>
              <a href="#pricing" className="block text-gray-300">Pricing</a>
              <button className="w-full bg-white text-black px-4 py-2 rounded-full font-medium">
                Start Building
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/30 via-black to-teal-900/30" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl" />
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 mb-8">
            <Cloud className="w-4 h-4 text-emerald-400" />
            <span className="text-sm text-gray-300">No coding required</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Build landing pages that{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              convert
            </span>
          </h1>
          
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Create stunning, high-converting landing pages in minutes. 
            No design skills or code required.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-emerald-500 to-teal-500 px-8 py-4 rounded-full font-bold text-lg hover:opacity-90 transition flex items-center justify-center gap-2">
              Start Free <ArrowRight className="w-5 h-5" />
            </button>
            <button className="border border-white/20 px-8 py-4 rounded-full font-medium hover:bg-white/10 transition">
              See Templates
            </button>
          </div>

          {/* Preview */}
          <div className="mt-16 relative">
            <div className="bg-white/5 border border-white/10 rounded-xl p-2 max-w-4xl mx-auto">
              <div className="bg-gray-900 rounded-lg aspect-video flex items-center justify-center">
                <div className="text-center">
                  <Globe className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                  <p className="text-gray-400">Your landing page here</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How it works</h2>
            <p className="text-gray-400">Three simple steps to your landing page</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.num}
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 bg-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need</h2>
            <p className="text-gray-400">Built for marketers, founders, and creators</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-emerald-500/50 transition">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates */}
      <section id="templates" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Proven templates</h2>
            <p className="text-gray-400">Start with designs that convert</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {templates.map((t, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-emerald-500/50 transition group">
                <div className={`h-32 bg-gradient-to-r ${t.color} flex items-center justify-center`}>
                  <Globe className="w-12 h-12 text-white" />
                </div>
                <div className="p-4">
                  <div className="text-sm text-gray-}</div>
                  <div className400">{t.category="font-semibold">{t.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 bg-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple pricing</h2>
            <p className="text-gray-400">Start free, upgrade when you scale</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-2">Free</h3>
              <div className="text-4xl font-bold mb-6">$0<span className="text-lg text-gray-400 font-normal">/mo</span></div>
              <ul className="space-y-3 mb-8">
                {['1 landing page', '5 templates', 'Basic analytics', 'LandingIQ subdomain'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-gray-300">
                    <Check className="w-5 h-5 text-green-400" /> {item}
                  </li>
                ))}
              </ul>
              <button className="w-full border border-white/20 py-3 rounded-full font-medium hover:bg-white/10 transition">
                Get Started
              </button>
            </div>
            
            <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/50 rounded-2xl p-8 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-1 rounded-full text-sm font-medium">
                Most Popular
              </div>
              <h3 className="text-xl font-semibold mb-2">Pro</h3>
              <div className="text-4xl font-bold mb-6">$19<span className="text-lg text-gray-400 font-normal">/mo</span></div>
              <ul className="space-y-3 mb-8">
                {['Unlimited pages', 'All templates', 'Custom domain', 'A/B testing', 'Priority support'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-gray-300">
                    <Check className="w-5 h-5 text-emerald-400" /> {item}
                  </li>
                ))}
              </ul>
              <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 py-3 rounded-full font-medium hover:opacity-90 transition">
                Upgrade Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Loved by founders</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-medium">{t.name}</div>
                    <div className="text-sm text-gray-400">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Start building today</h2>
          <p className="text-gray-400 mb-8">Create your first landing page in minutes. No credit card.</p>
          <button className="bg-gradient-to-r from-emerald-500 to-teal-500 px-10 py-4 rounded-full font-bold text-lg hover:opacity-90 transition">
            Create Free Account
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-md flex items-center justify-center">
              <Globe className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold">LandingIQ</span>
          </div>
          <div className="flex gap-6 text-gray-400 text-sm">
            <a href="#" className="hover:text-white transition">Privacy</a>
            <a href="#" className="hover:text-white transition">Terms</a>
          </div>
          <div className="text-gray-400 text-sm">
            © 2026 LandingIQ
          </div>
        </div>
      </footer>
    </div>
  );
}
