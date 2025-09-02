import React from 'react';
import { useInView } from '../hooks/useInView';
import QuoteModal from './QuoteModal';

const Products = () => {
  const [ref, isInView] = useInView({ threshold: 0.1 });
  const [isQuoteModalOpen, setIsQuoteModalOpen] = React.useState(false);

  const productCategories = [
    {
      name: 'Chillies',
      image: 'https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&cs=tinysrgb&w=400',
      items: ['Red Chillies', 'Green Chillies', 'Bird\'s Eye Chillies']
    },
    {
      name: 'Capsicum',
      image: 'https://images.pexels.com/photos/594137/pexels-photo-594137.jpeg?auto=compress&cs=tinysrgb&w=400',
      items: ['Red Capsicum', 'Yellow Capsicum', 'Green Capsicum']
    },
    {
      name: 'Berries',
      image: 'https://images.pexels.com/photos/70746/strawberries-red-fruit-royalty-free-70746.jpeg?auto=compress&cs=tinysrgb&w=400',
      items: ['Strawberries', 'Blueberries', 'Raspberries', 'Blackberries']
    },
    {
      name: 'Fruits',
      image: 'https://images.pexels.com/photos/1128678/pexels-photo-1128678.jpeg?auto=compress&cs=tinysrgb&w=400',
      items: ['Apples', 'Oranges', 'Bananas', 'Grapes', 'Mangoes']
    },
    {
      name: 'Cucumber',
      image: 'https://images.pexels.com/photos/2329440/pexels-photo-2329440.jpeg?auto=compress&cs=tinysrgb&w=400',
      items: ['Lebanese Cucumber', 'Continental Cucumber', 'Baby Cucumber']
    },
    {
      name: 'Essentials',
      image: 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=400',
      items: ['Potatoes', 'Onions', 'Garlic', 'Ginger', 'Herbs']
    },
    {
      name: 'Mushrooms',
      image: 'https://images.pexels.com/photos/1059905/pexels-photo-1059905.jpeg?auto=compress&cs=tinysrgb&w=400',
      items: ['Button Mushrooms', 'Portobello', 'Shiitake', 'Oyster']
    },
    {
      name: 'Tomatoes',
      image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=400',
      items: ['Cherry Tomatoes', 'Roma Tomatoes', 'Beef Tomatoes']
    }
  ];

  return (
    <section id="products" className="py-20 bg-white">
      
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-4xl lg:text-5xl font-bold text-gray-800 mb-6 transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            Freshkart <span className="bg-gradient-to-r from-green-600 to-yellow-600 bg-clip-text text-transparent">Product Catalogue</span>
          </h2>
          <p className={`text-xl text-gray-600 max-w-3xl mx-auto transition-all duration-1000 delay-200 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            Discover our extensive range of premium fresh produce, carefully selected from the finest farms across Australia.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {productCategories.map((category, index) => (
            <div
              key={index}
              className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2 border ${
                isInView 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              <div className="relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold drop-shadow-lg">{category.name}</h3>
                </div>
                <div className="absolute inset-0 bg-green-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-6 bg-white">
                <ul className="space-y-2">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-gray-700 flex items-center hover:text-green-600 transition-colors duration-200">
                      <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-green-600 rounded-full mr-3 group-hover:scale-125 transition-transform duration-200"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center mt-16 transition-all duration-1000 delay-1000 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <p className="text-lg text-gray-700 mb-6 font-medium">
            Looking for specific products? We offer custom sourcing for your unique requirements.
          </p>
          <button 
            onClick={() => setIsQuoteModalOpen(true)}
            className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
          >
            Request Custom Quote
          </button>
        </div>
      </div>
      
      <QuoteModal 
        isOpen={isQuoteModalOpen} 
        onClose={() => setIsQuoteModalOpen(false)} 
      />
    </section>
  );
};

export default Products;