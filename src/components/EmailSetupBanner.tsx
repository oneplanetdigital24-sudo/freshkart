import React, { useState } from 'react';
import { AlertCircle, X, ExternalLink } from 'lucide-react';

const EmailSetupBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 px-4 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <AlertCircle size={20} />
          <div>
            <p className="font-semibold">Email Configuration Required</p>
            <p className="text-sm opacity-90">
              Set up EmailJS to enable form submissions and email notifications
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <a
            href="https://www.emailjs.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center space-x-2"
          >
            <span>Setup EmailJS</span>
            <ExternalLink size={16} />
          </a>
          
          <button
            onClick={() => setIsVisible(false)}
            className="text-white hover:bg-white/20 p-1 rounded-full transition-colors duration-200"
          >
            <X size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmailSetupBanner;