import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const Partners = () => {
  const [ref, isInView] = useInView({ threshold: 0.2 });
  const [currentSlide, setCurrentSlide] = useState(0);

  const partners = [
    { name: 'Fresh Farms Co.', logo: 'https://via.placeholder.com/200x100/22c55e/white?text=Fresh+Farms' },
    { name: 'Green Valley', logo: 'https://via.placeholder.com/200x100/16a34a/white?text=Green+Valley' },
    { name: 'Organic Solutions', logo: 'https://via.placeholder.com/200x100/15803d/white?text=Organic+Solutions' },
    { name: 'Farm Direct', logo: 'https://via.placeholder.com/200x100/166534/white?text=Farm+Direct' },
    { name: 'Harvest Moon', logo: 'https://via.placeholder.com/200x100/14532d/white?text=Harvest+Moon' },
    { name: 'Pure Produce', logo: 'https://via.placeholder.com/200x100/365314/white?text=Pure+Produce' },
  ];

  const partnersPerSlide = 3;
  const totalSlides = Math.ceil(partners.length / partnersPerSlide);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 4000);
    return () => clearInterval(timer);
  }, [totalSlides]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const getCurrentPartners = () => {
    const startIndex = currentSlide * partnersPerSlide;
    return partners.slice(startIndex, startIndex + partnersPerSlide);
  };

  return (
    <section id="partners" className="py-20 bg-gray-50">
      
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-4xl lg:text-5xl font-bold text-gray-800 mb-6 transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            Our Trusted <span className="bg-gradient-to-r from-green-600 to-yellow-600 bg-clip-text text-transparent">Partners</span>
          </h2>
          <p className={`text-xl text-gray-600 max-w-3xl mx-auto transition-all duration-1000 delay-200 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            We collaborate with premium farms and suppliers to bring you the finest quality produce.
          </p>
        </div>

        <div className="relative">
          {/* Partner Cards */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {Array.from({ length: totalSlides }, (_, slideIndex) => (
                <div key={slideIndex} className="w-full flex-shrink-0">
                  <div className="grid md:grid-cols-3 gap-8 px-4">
                    {partners
                      .slice(slideIndex * partnersPerSlide, (slideIndex + 1) * partnersPerSlide)
                      .map((partner, index) => (
                      <div
                        key={index}
                        className={`bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2 border ${
                          isInView 
                            ? 'opacity-100 translate-y-0' 
                            : 'opacity-0 translate-y-8'
                        }`}
                        style={{ transitionDelay: `${400 + index * 150}ms` }}
                      >
                        <div className="text-center">
                          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 mb-6 hover:from-green-100 hover:to-green-200 transition-colors duration-300">
                            <img
                              src={partner.logo}
                              alt={partner.name}
                              className="w-full h-16 object-contain filter hover:brightness-110 transition-all duration-300"
                            />
                          </div>
                          <h3 className="text-lg font-semibold text-gray-800 hover:text-green-600 transition-colors duration-200">{partner.name}</h3>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-50 text-gray-600 p-3 rounded-full shadow-lg transition-all duration-200 z-10"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-50 text-gray-600 p-3 rounded-full shadow-lg transition-all duration-200 z-10"
          >
            <ChevronRight size={24} />
          </button>

          {/* Slide Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: totalSlides }, (_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentSlide ? 'bg-green-500' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;