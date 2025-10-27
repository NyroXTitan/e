import React, { useEffect, useState } from 'react';
import { Heart, Sparkles, Users, Shield, ArrowDown } from 'lucide-react';

export default function AboutHeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative w-full min-h-[70vh] flex items-center justify-center text-white overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-16 left-8 animate-float">
          <Heart className="h-6 w-6 text-pink-300 opacity-60" />
        </div>
        <div className="absolute top-24 right-16 animate-float-delayed">
          <Sparkles className="h-5 w-5 text-yellow-300 opacity-60" />
        </div>
        <div className="absolute bottom-24 left-16 animate-float">
          <Users className="h-5 w-5 text-blue-300 opacity-60" />
        </div>
        <div className="absolute bottom-16 right-24 animate-float-delayed">
          <Shield className="h-5 w-5 text-green-300 opacity-60" />
        </div>
      </div>

      {/* Main Content */}
      <div className={`relative z-10 text-center max-w-4xl px-6 py-20 md:py-24 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        {/* Top Decorative Element */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center animate-pulse">
              <span className="text-xl">🐾</span>
            </div>
            <div className="absolute -inset-1 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full opacity-30 animate-ping"></div>
          </div>
        </div>

        {/* Main Title */}
        <h1 className="font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight mb-4">
          <span className="block text-white drop-shadow-2xl mb-1">
            We're
          </span>
          <span className="block bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent drop-shadow-2xl">
            Petify
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl font-semibold text-white/90 drop-shadow-lg mb-4">
          Your Pet's Best Friend
        </p>

        {/* Description */}
        <p className="text-base md:text-lg text-white/80 drop-shadow-sm max-w-2xl mx-auto leading-relaxed mb-8">
          AI-powered insights, personalized care, and a whole lot of tail wags. 
          We're revolutionizing how pet parents care for their furry family members.
        </p>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-8">
          <div className="text-center group">
            <div className="text-3xl md:text-4xl font-bold text-white mb-1 group-hover:scale-110 transition-transform duration-300">
              10K+
            </div>
            <div className="text-white/80 text-xs md:text-sm">Happy Pets</div>
          </div>
          <div className="text-center group">
            <div className="text-3xl md:text-4xl font-bold text-white mb-1 group-hover:scale-110 transition-transform duration-300">
              50+
            </div>
            <div className="text-white/80 text-xs md:text-sm">Cities</div>
          </div>
          <div className="text-center group">
            <div className="text-3xl md:text-4xl font-bold text-white mb-1 group-hover:scale-110 transition-transform duration-300">
              99%
            </div>
            <div className="text-white/80 text-xs md:text-sm">Satisfaction</div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <button className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold rounded-full hover:from-pink-600 hover:to-purple-600 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl text-sm">
            Learn More
          </button>
          <button className="px-6 py-3 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300 hover:scale-105 backdrop-blur-sm text-sm">
            Our Story
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="h-5 w-5 text-white/60" />
        </div>
      </div>
    </section>
  );
}
