import React from 'react';
import { Leaf, DollarSign, Clock, ShoppingCart } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import PartnerModal from './PartnerModal';

const Aim = () => {
  const [ref, isInView] = useInView({ threshold: 0.2 });
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const aims = [
    {
      icon: Leaf,
      title: 'Maximum Freshness',
      description: 'Direct sourcing from farms ensures peak freshness and quality in every delivery'
    },
    {
      icon: DollarSign,
      title: 'No Middleman Markups',
      description: 'Fair pricing by eliminating unnecessary intermediaries and passing savings to you'
    },
    {
      icon: Clock,
      title: 'Save 20% of Your Time',
      description: 'Streamlined ordering and reliable delivery so you can focus on your business'
    },
    {
      icon: ShoppingCart,
      title: 'Customized Orders',
      description: 'Tailored solutions to meet your specific business needs and requirements'
    }
  ];

  return (
    <section id="aim" className="py-20 bg-gray-50 relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-5">
        <img
          src="https://images.pexels.com/photos/1414651/pexels-photo-1414651.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-green-50/80 to-white/80"></div>
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-4xl lg:text-5xl font-bold text-gray-800 mb-6 transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            Our <span className="bg-gradient-to-r from-green-600 to-yellow-600 bg-clip-text text-transparent">Aim</span>
          </h2>
          <p className={`text-xl text-gray-600 max-w-3xl mx-auto transition-all duration-1000 delay-200 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            We're committed to revolutionizing how businesses source their fresh produce through innovation, quality, and exceptional service.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {aims.map((aim, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2 border ${
                isInView 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <aim.icon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{aim.title}</h3>
                <p className="text-gray-600 leading-relaxed">{aim.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-800 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Partner With Us Today
          </button>
        </div>
      </div>
      
      <PartnerModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </section>
  );
};

export default Aim;