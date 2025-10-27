import React, { useEffect, useRef, useState } from 'react';
import { Linkedin, Twitter, Mail, Github, Heart, Award, Users } from 'lucide-react';

export default function MeetTheTeam() {
  const [visible, setVisible] = useState([false, false, false]);
  const containerRef = useRef(null);

  const team = [
    {
      name: 'Sarah Chen',
      role: 'CEO & Founder',
      image: '/team/sarah.jpg',
      bio: 'Pet lover with 10+ years in tech. Started Petify after her rescue dog Luna inspired her to revolutionize pet care.',
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'sarah@petify.com'
      },
      color: 'from-pink-500 to-purple-500'
    },
    {
      name: 'Mike Johnson',
      role: 'CTO',
      image: '/team/mike.jpg',
      bio: 'AI expert and dog dad. Leads our technical vision to create smarter, more intuitive pet care solutions.',
      social: {
        linkedin: '#',
        github: '#',
        email: 'mike@petify.com'
      },
      color: 'from-blue-500 to-indigo-500'
    },
    {
      name: 'Emily Davis',
      role: 'Head of Design',
      image: '/team/emily.jpg',
      bio: 'Creative director and cat enthusiast. Ensures every interaction with Petify feels warm and welcoming.',
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'emily@petify.com'
      },
      color: 'from-green-500 to-emerald-500'
    },
  ];

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) {
            const idx = target.getAttribute('data-idx');
            setTimeout(() => {
              setVisible(v => v.map((vis, i) => (i === +idx ? true : vis)));
            }, idx * 200);
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.2 }
    );

    const cards = containerRef.current.querySelectorAll('.team-card');
    cards.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="w-full bg-gradient-to-br from-gray-50 to-white py-16 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-8 left-8 w-48 h-48 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-8 right-8 w-48 h-48 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full text-purple-700 font-medium mb-4 text-sm">
            <Users className="h-3 w-3" />
            Meet the Team
          </div>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
            The People Behind Petify
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Meet the passionate team of pet lovers, tech innovators, and design experts 
            who are working together to revolutionize pet care.
          </p>
        </div>

        {/* Team Grid */}
        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member, idx) => (
            <div
              key={idx}
              data-idx={idx}
              className={`team-card group relative bg-white rounded-2xl p-6 text-center transition-all duration-500 ${
                visible[idx] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              } hover:shadow-2xl hover:scale-105 border border-gray-100`}
            >
              {/* Card Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${member.color} rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
              
              {/* Profile Image */}
              <div className="relative z-10 mb-4">
                <div className="relative inline-block">
                  <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-3 border-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <img
                      src={member.image}
                      alt={`${member.name} - ${member.role}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className={`absolute -inset-1 bg-gradient-to-r ${member.color} rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl`}></div>
                </div>
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-purple-600 transition-colors duration-300">
                  {member.name}
                </h3>
                <p className="text-purple-600 font-semibold mb-3 text-base">
                  {member.role}
                </p>
                <p className="text-gray-600 leading-relaxed mb-4 text-xs">
                  {member.bio}
                </p>

                {/* Social Links */}
                <div className="flex justify-center gap-2">
                  {member.social.linkedin && (
                    <a href={member.social.linkedin} className="p-1.5 bg-gray-100 rounded-full hover:bg-purple-100 transition-colors duration-300 group-hover:scale-110">
                      <Linkedin className="h-3 w-3 text-gray-600 group-hover:text-purple-600" />
                    </a>
                  )}
                  {member.social.twitter && (
                    <a href={member.social.twitter} className="p-1.5 bg-gray-100 rounded-full hover:bg-purple-100 transition-colors duration-300 group-hover:scale-110">
                      <Twitter className="h-3 w-3 text-gray-600 group-hover:text-purple-600" />
                    </a>
                  )}
                  {member.social.github && (
                    <a href={member.social.github} className="p-1.5 bg-gray-100 rounded-full hover:bg-purple-100 transition-colors duration-300 group-hover:scale-110">
                      <Github className="h-3 w-3 text-gray-600 group-hover:text-purple-600" />
                    </a>
                  )}
                  {member.social.email && (
                    <a href={`mailto:${member.social.email}`} className="p-1.5 bg-gray-100 rounded-full hover:bg-purple-100 transition-colors duration-300 group-hover:scale-110">
                      <Mail className="h-3 w-3 text-gray-600 group-hover:text-purple-600" />
                    </a>
                  )}
                </div>
              </div>

              {/* Hover Effect Border */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-purple-200 transition-colors duration-300"></div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center group">
            <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">100%</div>
            <div className="text-gray-600 text-sm">Pet Lovers</div>
          </div>
          <div className="text-center group">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
              <Award className="h-6 w-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">5+</div>
            <div className="text-gray-600 text-sm">Years Experience</div>
          </div>
          <div className="text-center group">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
              <Users className="h-6 w-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">50+</div>
            <div className="text-gray-600 text-sm">Team Members</div>
          </div>
        </div>
      </div>
    </section>
  );
}
