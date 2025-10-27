import React, { useEffect, useRef, useState } from 'react';
import { Shield, Lightbulb, Heart, Users, Award, Star } from 'lucide-react';

const coreValues = [
  {
    title: 'Trust',
    description: 'Building lasting relationships with pet parents through transparency, reliability, and consistent care.',
    icon: Shield,
    iconColor: 'text-purple-600',
    bgColor: 'bg-gradient-to-br from-purple-100 to-purple-200',
    iconBg: 'bg-gradient-to-br from-purple-500 to-purple-600',
    shadow: 'hover:shadow-purple-400',
    features: ['Transparent Communication', 'Reliable Service', 'Consistent Quality']
  },
  {
    title: 'Innovation',
    description: 'Using cutting-edge technology to create smarter, more intuitive pet care solutions that adapt to your needs.',
    icon: Lightbulb,
    iconColor: 'text-blue-600',
    bgColor: 'bg-gradient-to-br from-blue-100 to-blue-200',
    iconBg: 'bg-gradient-to-br from-blue-500 to-blue-600',
    shadow: 'hover:shadow-blue-400',
    features: ['AI-Powered Insights', 'Smart Recommendations', 'Continuous Learning']
  },
  {
    title: 'Pet-First',
    description: 'Every feature, every decision, and every interaction is designed with your pet\'s wellbeing as the top priority.',
    icon: Heart,
    iconColor: 'text-green-600',
    bgColor: 'bg-gradient-to-br from-green-100 to-green-200',
    iconBg: 'bg-gradient-to-br from-green-500 to-green-600',
    shadow: 'hover:shadow-green-400',
    features: ['Pet Safety First', 'Compassionate Care', 'Tailored Solutions']
  },
];

const OurCoreValues = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState([false, false, false]);

  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const index = entry.target.getAttribute('data-idx');
            setTimeout(() => {
              setVisible(prev =>
                prev.map((v, i) => (i === +index ? true : v))
              );
            }, index * 200);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    const blocks = sectionRef.current.querySelectorAll('.value-card');
    blocks.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="w-full px-6 py-16 bg-gradient-to-br from-white to-purple-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-16 right-16 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-16 left-16 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full text-purple-700 font-medium mb-4 text-sm">
            <Star className="h-3 w-3" />
            Our Core Values
          </div>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
            What We Stand For
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            These core values guide everything we do, from product development to customer service, 
            ensuring we always put pets and their families first.
          </p>
        </div>

        {/* Values Grid */}
        <div
          ref={sectionRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {coreValues.map((value, idx) => {
            const Icon = value.icon;
            return (
              <div
                key={idx}
                data-idx={idx}
                className={`value-card group relative bg-white rounded-2xl p-6 text-center transition-all duration-500 hover:scale-105 border border-gray-100 ${
                  visible[idx]
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-12'
                } hover:shadow-2xl`}
              >
                {/* Card Background Gradient */}
                <div className={`absolute inset-0 ${value.bgColor} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                
                {/* Icon Container */}
                <div className="relative z-10 mb-4">
                  <div
                    className={`w-16 h-16 mx-auto rounded-xl ${value.iconBg} flex items-center justify-center mb-3 transition-all duration-300 group-hover:scale-110 shadow-lg`}
                    aria-label={`${value.title} Icon`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className={`absolute -inset-1 ${value.iconBg} rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl`}></div>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors duration-300">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4 text-sm">
                    {value.description}
                  </p>
                  
                  {/* Features List */}
                  <div className="space-y-1.5">
                    {value.features.map((feature, featureIdx) => (
                      <div key={featureIdx} className="flex items-center gap-2 text-xs text-gray-600">
                        <div className={`w-1.5 h-1.5 rounded-full ${value.iconBg.replace('bg-gradient-to-br', 'bg')}`}></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-purple-200 transition-colors duration-300"></div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 md:p-8 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-3">
              Living Our Values
            </h3>
            <p className="text-lg text-white/90 mb-6 max-w-xl mx-auto">
              Every day, we strive to embody these values in everything we do, 
              creating a better world for pets and their families.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button className="px-6 py-3 bg-white text-purple-600 font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg text-sm">
                Join Our Community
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
};

export default OurCoreValues;
