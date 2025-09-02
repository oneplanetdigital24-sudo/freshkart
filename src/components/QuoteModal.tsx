import React, { useState } from 'react';
import { X, Send, Building, MapPin, User, Mail, Phone, Package } from 'lucide-react';
import SuccessPopup from './SuccessPopup';
import { sendEmail } from '../utils/emailService';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    businessName: '',
    businessAddress: '',
    contactName: '',
    email: '',
    phone: '',
    productRequirements: '',
    estimatedVolume: '',
    deliveryFrequency: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.businessName.trim()) {
      newErrors.businessName = 'Business name is required';
    }

    if (!formData.businessAddress.trim()) {
      newErrors.businessAddress = 'Business address is required';
    }

    if (!formData.contactName.trim()) {
      newErrors.contactName = 'Contact name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.productRequirements.trim()) {
      newErrors.productRequirements = 'Product requirements are required';
    } else if (formData.productRequirements.trim().length < 10) {
      newErrors.productRequirements = 'Please provide more detailed requirements (minimum 10 characters)';
    }

    if (!formData.estimatedVolume) {
      newErrors.estimatedVolume = 'Please select estimated volume';
    }

    if (!formData.deliveryFrequency) {
      newErrors.deliveryFrequency = 'Please select delivery frequency';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const emailData = {
        to_email: formData.email,
        to_name: formData.contactName,
        from_name: formData.contactName,
        from_email: formData.email,
        subject: `Quote Request from ${formData.businessName}`,
        message: `Business: ${formData.businessName}\nAddress: ${formData.businessAddress}\nContact: ${formData.contactName}\nPhone: ${formData.phone}\nVolume: ${formData.estimatedVolume}\nFrequency: ${formData.deliveryFrequency}\nRequirements: ${formData.productRequirements}\nAdditional Info: ${formData.message}`,
        form_type: 'Quote Request',
        business_name: formData.businessName,
        phone: formData.phone,
        address: formData.businessAddress,
        requirements: formData.productRequirements,
        volume: formData.estimatedVolume,
        frequency: formData.deliveryFrequency,
      };

      const emailSent = await sendEmail(emailData);
      
      if (!emailSent) {
        throw new Error('Failed to send email');
      }
      
      setFormData({
        businessName: '',
        businessAddress: '',
        contactName: '',
        email: '',
        phone: '',
        productRequirements: '',
        estimatedVolume: '',
        deliveryFrequency: '',
        message: ''
      });
      setErrors({});
      onClose();
      setShowSuccessPopup(true);
    } catch (error) {
      console.error('Form submission error:', error);
      setShowSuccessPopup(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-green-500 to-green-600 p-8 rounded-t-3xl">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white hover:bg-white/20 p-2 rounded-full transition-colors duration-200"
          >
            <X size={24} />
          </button>
          
          <div className="text-center text-white">
            <h2 className="text-3xl font-bold mb-2">Request Custom Quote</h2>
            <p className="text-green-100">Get a personalized quote for your fresh produce needs</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Business Name */}
            <div className="md:col-span-2">
              <label htmlFor="businessName" className="block text-sm font-semibold text-gray-700 mb-2">
                <Building size={16} className="inline mr-2" />
                Business Name *
              </label>
              <input
                type="text"
                id="businessName"
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                required
                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 ${
                  errors.businessName ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="Enter your business name"
              />
              {errors.businessName && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <X size={16} className="mr-1" />
                  {errors.businessName}
                </p>
              )}
            </div>

            {/* Business Address */}
            <div className="md:col-span-2">
              <label htmlFor="businessAddress" className="block text-sm font-semibold text-gray-700 mb-2">
                <MapPin size={16} className="inline mr-2" />
                Business Address *
              </label>
              <input
                type="text"
                id="businessAddress"
                name="businessAddress"
                value={formData.businessAddress}
                onChange={handleChange}
                required
                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 ${
                  errors.businessAddress ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="Enter your complete business address"
              />
              {errors.businessAddress && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <X size={16} className="mr-1" />
                  {errors.businessAddress}
                </p>
              )}
            </div>

            {/* Contact Name */}
            <div>
              <label htmlFor="contactName" className="block text-sm font-semibold text-gray-700 mb-2">
                <User size={16} className="inline mr-2" />
                Contact Name *
              </label>
              <input
                type="text"
                id="contactName"
                name="contactName"
                value={formData.contactName}
                onChange={handleChange}
                required
                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 ${
                  errors.contactName ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="Your full name"
              />
              {errors.contactName && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <X size={16} className="mr-1" />
                  {errors.contactName}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                <Mail size={16} className="inline mr-2" />
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 ${
                  errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="your@email.com"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <X size={16} className="mr-1" />
                  {errors.email}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                <Phone size={16} className="inline mr-2" />
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 ${
                  errors.phone ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="+61 xxx xxx xxx"
              />
              {errors.phone && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <X size={16} className="mr-1" />
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Estimated Volume */}
            <div>
              <label htmlFor="estimatedVolume" className="block text-sm font-semibold text-gray-700 mb-2">
                <Package size={16} className="inline mr-2" />
                Estimated Volume *
              </label>
              <select
                id="estimatedVolume"
                name="estimatedVolume"
                value={formData.estimatedVolume}
                onChange={handleChange}
                required
                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 ${
                  errors.estimatedVolume ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
              >
                <option value="">Select volume range</option>
                <option value="small">Small (Under $500/week)</option>
                <option value="medium">Medium ($500-$2000/week)</option>
                <option value="large">Large ($2000-$5000/week)</option>
                <option value="enterprise">Enterprise ($5000+/week)</option>
              </select>
              {errors.estimatedVolume && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <X size={16} className="mr-1" />
                  {errors.estimatedVolume}
                </p>
              )}
            </div>

            {/* Delivery Frequency */}
            <div className="md:col-span-2">
              <label htmlFor="deliveryFrequency" className="block text-sm font-semibold text-gray-700 mb-2">
                Delivery Frequency *
              </label>
              <select
                id="deliveryFrequency"
                name="deliveryFrequency"
                value={formData.deliveryFrequency}
                onChange={handleChange}
                required
                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 ${
                  errors.deliveryFrequency ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
              >
                <option value="">Select delivery frequency</option>
                <option value="daily">Daily</option>
                <option value="twice-weekly">Twice Weekly</option>
                <option value="weekly">Weekly</option>
                <option value="bi-weekly">Bi-weekly</option>
                <option value="monthly">Monthly</option>
                <option value="as-needed">As Needed</option>
              </select>
              {errors.deliveryFrequency && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <X size={16} className="mr-1" />
                  {errors.deliveryFrequency}
                </p>
              )}
            </div>

            {/* Product Requirements */}
            <div className="md:col-span-2">
              <label htmlFor="productRequirements" className="block text-sm font-semibold text-gray-700 mb-2">
                Product Requirements *
              </label>
              <textarea
                id="productRequirements"
                name="productRequirements"
                value={formData.productRequirements}
                onChange={handleChange}
                required
                rows={4}
                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 resize-vertical ${
                  errors.productRequirements ? 'border-red-500 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="Please specify the types of produce you need (e.g., organic vegetables, seasonal fruits, specific quantities, quality requirements, etc.)"
              />
              {errors.productRequirements && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <X size={16} className="mr-1" />
                  {errors.productRequirements}
                </p>
              )}
            </div>

            {/* Additional Message */}
            <div className="md:col-span-2">
              <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                Additional Information
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 resize-vertical"
                placeholder="Any special requirements, dietary restrictions, or additional information..."
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-8">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 disabled:from-gray-400 disabled:to-gray-500 text-white py-4 px-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100 inline-flex items-center justify-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Send size={20} />
                  <span>Request Quote</span>
                </>
              )}
            </button>
          </div>

          <p className="text-sm text-gray-500 text-center mt-4">
            We'll prepare a detailed quote and send it to you within 24 hours.
          </p>
        </form>
      </div>
      
      <SuccessPopup
        isOpen={showSuccessPopup}
        onClose={() => setShowSuccessPopup(false)}
        title="Quote Request Sent!"
        message="Thank you for your quote request! We will prepare a detailed quote and send it to you within 24 hours. Our team will contact you soon to discuss your requirements."
      />
    </div>
  );
};

export default QuoteModal;