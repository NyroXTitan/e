import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, ArrowRight } from 'lucide-react';

const HeroSection = () => {
  const navigate = useNavigate();

  const handleBreedDetection = () => {
    navigate('/breed-detection');
  };

  return (
    <section className="bg-gradient-to-br from-purple-50 via-blue-50 to-white py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-8 lg:gap-12">
          
          {/* Left: Text Content */}
          <div className="lg:w-1/2 text-center lg:text-left">
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
                Discover Your Pet's 
                <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"> Breed</span>
              </h1>
              <p className="text-base lg:text-lg text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Upload a photo and let our AI instantly identify breeds, suggest care tips,
                and connect you with the perfect products and breeders.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <button 
                  onClick={handleBreedDetection}
                  className="group inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-lg transition-all duration-300 ease-in-out hover:from-purple-700 hover:to-blue-700 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25"
                >
                  <Camera className="h-4 w-4 mr-2" />
                  Detect Your Breed
                  <ArrowRight className="h-3 w-3 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
                
                <button 
                  onClick={() => navigate('/products')}
                  className="inline-flex items-center justify-center px-6 py-3 border-2 border-purple-600 text-purple-600 font-semibold rounded-lg transition-all duration-300 ease-in-out hover:bg-purple-600 hover:text-white hover:scale-105"
                >
                  Browse Products
                </button>
              </div>
            </div>
          </div>

          {/* Right: Dog Image Card */}
          <div className="lg:w-1/2">
            <div className="relative">
              <div className="rounded-xl shadow-xl bg-white p-3 lg:p-4 transform hover:scale-105 transition-transform duration-500">
                <img
                  src="/Home.jpg"
                  alt="Dog in modern home"
                  className="rounded-lg object-cover w-full h-auto"
                />
                {/* Decorative elements */}
                <div className="absolute -top-3 -right-3 w-6 h-6 bg-purple-500 rounded-full opacity-20"></div>
                <div className="absolute -bottom-3 -left-3 w-8 h-8 bg-blue-500 rounded-full opacity-20"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
