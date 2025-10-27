import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Camera,
  ShoppingBag,
  Users,
  Heart,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

const features = [
  {
    title: 'Breed Detection',
    icon: <Camera className="h-8 w-8" />,
    text: 'Instant AI-powered breed identification from any photo',
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    route: '/breed-detection',
  },
  {
    title: 'Smart Shopping',
    icon: <ShoppingBag className="h-8 w-8" />,
    text: 'Personalized product recommendations for your pet\'s needs',
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    route: '/products',
  },
  {
    title: 'Breeder Connect',
    icon: <Users className="h-8 w-8" />,
    text: 'Find trusted breeders in your area with verified reviews',
    color: 'from-green-500 to-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    route: '/breeder-connect',
  },
  {
    title: 'Care Tips',
    icon: <Heart className="h-8 w-8" />,
    text: 'Personalized care guides based on your pet\'s breed and age',
    color: 'from-pink-500 to-pink-600',
    bgColor: 'bg-pink-50',
    borderColor: 'border-pink-200',
    route: '/about-us',
  },
];

const SmartFeaturesSection = () => {
  const navigate = useNavigate();

  const handleFeatureClick = (route) => {
    navigate(route);
  };

  return (
    <section className="bg-gradient-to-br from-purple-50 via-blue-50 to-white py-20 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-purple-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-blue-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-pink-200 rounded-full opacity-20 animate-pulse delay-500"></div>
      </div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <div className="mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mb-6">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6">
            Smart Pet 
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"> Intelligence</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            AI-powered tools to understand and care for your furry friends with precision and love
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map(({ title, icon, text, color, bgColor, borderColor, route }, index) => (
            <div
              key={title}
              onClick={() => handleFeatureClick(route)}
              className="group cursor-pointer transform transition-all duration-300 hover:-translate-y-2 hover:scale-105"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`${bgColor} ${borderColor} border-2 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:shadow-purple-500/20`}>
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${color} rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white">
                    {icon}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-purple-600 transition-colors duration-300">
                  {title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {text}
                </p>

                <div className="flex items-center text-purple-600 font-semibold group-hover:text-purple-700 transition-colors duration-300">
                  <span className="text-sm">Learn More</span>
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16">
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl mx-auto border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to discover your pet\'s potential?
            </h3>
            <p className="text-gray-600 mb-6">
              Join thousands of pet owners who trust our AI-powered platform for better pet care
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => navigate('/breed-detection')}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                Start Free Detection
              </button>
              <button 
                onClick={() => navigate('/products')}
                className="px-8 py-4 border-2 border-purple-600 text-purple-600 font-semibold rounded-xl hover:bg-purple-600 hover:text-white transition-all duration-300 hover:scale-105"
              >
                Browse Products
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmartFeaturesSection;
