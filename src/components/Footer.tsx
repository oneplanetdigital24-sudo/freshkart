import React from 'react';
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-green-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4">Freshkart Pty Ltd</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Your trusted partner in delivering the freshest, highest-quality produce directly to your business. 
              We specialize in sourcing premium fruits, vegetables, and specialty produce across Australia.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-green-400" />
                <span className="text-gray-300">info@freshkart.com.au</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-green-400" />
                <span className="text-gray-300">+61 2 1234 5678</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={16} className="text-green-400" />
                <span className="text-gray-300">Sydney, NSW, Australia</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-300 hover:text-green-400 transition-colors duration-200">Home</a></li>
              <li><a href="#about" className="text-gray-300 hover:text-green-400 transition-colors duration-200">About Us</a></li>
              <li><a href="#aim" className="text-gray-300 hover:text-green-400 transition-colors duration-200">Our Aim</a></li>
              <li><a href="#products" className="text-gray-300 hover:text-green-400 transition-colors duration-200">Products</a></li>
              <li><a href="#partners" className="text-gray-300 hover:text-green-400 transition-colors duration-200">Partners</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-green-400 transition-colors duration-200">Contact</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-green-600 hover:bg-green-500 rounded-full flex items-center justify-center transition-colors duration-200">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-green-600 hover:bg-green-500 rounded-full flex items-center justify-center transition-colors duration-200">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-green-600 hover:bg-green-500 rounded-full flex items-center justify-center transition-colors duration-200">
                <Linkedin size={20} />
              </a>
            </div>
            <div className="mt-6">
              <h5 className="text-sm font-semibold text-gray-400 mb-2">Business Hours</h5>
              <p className="text-sm text-gray-300">Mon-Fri: 6AM - 6PM</p>
              <p className="text-sm text-gray-300">Saturday: 7AM - 2PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 Freshkart Pty Ltd. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-400">
            <a href="#" className="hover:text-green-400 transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-green-400 transition-colors duration-200">Terms of Service</a>
            <a href="#" className="hover:text-green-400 transition-colors duration-200">ABN: 12 345 678 901</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;