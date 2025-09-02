import React from 'react';
import { useInView } from '../hooks/useInView';

const About = () => {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <section id="about" className="py-20 bg-white">

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-4xl lg:text-5xl font-bold text-gray-800 mb-6 transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            About <span className="bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">Freshkart</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className={`transition-all duration-1000 delay-200 ${
            isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
          }`}>
            <img
              src="https://images.pexels.com/photos/1414651/pexels-photo-1414651.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Fresh vegetables"
              className="rounded-2xl shadow-2xl"
            />
          </div>

          <div className={`space-y-6 transition-all duration-1000 delay-400 ${
            isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
          }`}>
            <div className="prose prose-lg text-gray-700">
              <p className="text-xl leading-relaxed mb-6">
                Welcome to <strong className="text-green-600">Freshkart Pty Ltd</strong>, your trusted partner in delivering the freshest, highest-quality produce directly to your business. Based in Australia, we specialize in sourcing and supplying premium fruits, vegetables, and specialty produce to restaurants, cafes, retailers, and food service providers across the region.
              </p>
              
              <p className="text-lg leading-relaxed mb-6">
                At Freshkart, we understand that the foundation of exceptional food lies in exceptional ingredients. That's why we work directly with local farmers and trusted growers to ensure every item in our catalog meets the highest standards of freshness, flavor, and quality.
              </p>

              <p className="text-lg leading-relaxed">
                Our commitment goes beyond just delivering produce – we're dedicated to building lasting partnerships with our clients, providing competitive pricing, reliable delivery, and personalized service that helps your business thrive.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="text-center p-4 bg-gray-50 rounded-xl shadow-sm border">
                <h3 className="text-2xl font-bold text-green-600">500+</h3>
                <p className="text-gray-600">Happy Clients</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl shadow-sm border">
                <h3 className="text-2xl font-bold text-green-600">100%</h3>
                <p className="text-gray-600">Fresh Guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;