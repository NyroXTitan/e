import React, { useEffect, useRef, useState } from 'react';
import { Heart, Shield, Sparkles, Target, Users, Zap } from 'lucide-react';

const missions = [
  {
    title: 'Pet Love',
    icon: Heart,
    bg: 'bg-gradient-to-br from-pink-100 to-purple-100',
    iconBg: 'bg-gradient-to-br from-pink-500 to-purple-500',
    desc: 'Powered by Passion',
    details: 'Every decision we make is driven by our deep love for pets and their wellbeing.',
  },
  {
    title: 'Trust',
    icon: Shield,
    bg: 'bg-gradient-to-br from-blue-100 to-indigo-100',
    iconBg: 'bg-gradient-to-br from-blue-500 to-indigo-500',
    desc: 'Growing Every Day',
    details: 'Building lasting relationships with pet parents through transparency and reliability.',
  },
  {
    title: 'Innovation',
    icon: Sparkles,
    bg: 'bg-gradient-to-br from-green-100 to-emerald-100',
    iconBg: 'bg-gradient-to-br from-green-500 to-emerald-500',
    desc: 'AI In Training',
    details: 'Using cutting-edge technology to create smarter, more personalized pet care solutions.',
  },
];

export default function OurMission() {
  const containerRef = useRef(null);
  const [visible, setVisible] = useState([false, false, false]);

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) {
            const idx = target.getAttribute('data-idx');
            setTimeout(() => {
              setVisible(v => v.map((vis, i) => (i === +idx ? true : vis)));
            }, idx * 300); // staggered by 0.3s
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.3 }
    );

    const blocks = containerRef.current.querySelectorAll('.mission-block');
    blocks.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="w-full px-6 py-16 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-16 right-8 w-48 h-48 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-16 left-8 w-48 h-48 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full text-purple-700 font-medium mb-4 text-sm">
            <Target className="h-3 w-3" />
            Our Mission
          </div>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
            What Drives Us
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            We believe every pet deserves personalized care. Our AI technology helps pet parents 
            make informed decisions for their furry family members with love, trust, and innovation.
          </p>
        </div>

        {/* Mission Cards */}
        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {missions.map(({ title, icon: Icon, bg, iconBg, desc, details }, idx) => (
            <div
              key={idx}
              data-idx={idx}
              className={`mission-block group relative bg-white rounded-2xl p-6 text-center transition-all duration-500 ${
                visible[idx] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              } hover:shadow-2xl hover:scale-105 cursor-default border border-gray-100`}
            >
              {/* Card Background Gradient */}
              <div className={`absolute inset-0 ${bg} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              
              {/* Icon Container */}
              <div className="relative z-10 mb-4">
                <div className={`${iconBg} rounded-xl w-16 h-16 mx-auto flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 to-blue-400 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl"></div>
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors duration-300">
                  {title}
                </h3>
                <p className="text-purple-600 font-semibold mb-3 text-base">
                  {desc}
                </p>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {details}
                </p>
              </div>

              {/* Hover Effect Border */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-purple-200 transition-colors duration-300"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 md:p-8 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-3">
              Join Our Mission
            </h3>
            <p className="text-lg text-white/90 mb-6 max-w-xl mx-auto">
              Be part of a community that's revolutionizing pet care through technology and compassion.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button className="px-6 py-3 bg-white text-purple-600 font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg text-sm">
                Get Started
              </button>
              <button className="px-6 py-3 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300 hover:scale-105 text-sm">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
