// Email service configuration
import emailjs from '@emailjs/browser';

// EmailJS Configuration - Replace with your actual values
const EMAILJS_CONFIG = {
  serviceId: 'service_freshkart', // Replace with your EmailJS service ID
  templateId: 'template_freshkart', // Replace with your EmailJS template ID
  publicKey: 'your_public_key_here', // Replace with your EmailJS public key
  adminEmail: 'admin@freshkart.com.au', // Replace with admin email
};

// Initialize EmailJS
emailjs.init(EMAILJS_CONFIG.publicKey);

export interface EmailData {
  to_email: string;
  to_name: string;
  from_name: string;
  from_email: string;
  subject: string;
  message: string;
  form_type: string;
  business_name?: string;
  phone?: string;
  address?: string;
  requirements?: string;
  volume?: string;
  frequency?: string;
}

export const sendEmail = async (emailData: EmailData): Promise<boolean> => {
  try {
    // Send email to admin
    const adminEmailData = {
      ...emailData,
      to_email: EMAILJS_CONFIG.adminEmail,
      to_name: 'Freshkart Admin',
      subject: `New ${emailData.form_type} - ${emailData.subject}`,
    };

    await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateId,
      adminEmailData
    );

    // Send confirmation email to user
    const userEmailData = {
      ...emailData,
      subject: `Thank you for contacting Freshkart - ${emailData.form_type}`,
      message: getConfirmationMessage(emailData.form_type),
    };

    await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateId,
      userEmailData
    );

    return true;
  } catch (error) {
    console.error('Email sending failed:', error);
    return false;
  }
};

const getConfirmationMessage = (formType: string): string => {
  switch (formType) {
    case 'Quote Request':
      return `Thank you for your quote request! We have received your inquiry and will prepare a detailed quote for you. Our team will contact you within 24-48 hours to discuss your fresh produce requirements and provide you with competitive pricing.`;
    
    case 'Partnership Request':
      return `Thank you for your interest in partnering with Freshkart! We have received your partnership application and will review it carefully. Our business development team will contact you within 2-3 business days to discuss potential collaboration opportunities.`;
    
    case 'Contact Message':
      return `Thank you for contacting Freshkart! We have received your message and will get back to you within 24 hours. Our team is excited to help you with your fresh produce needs.`;
    
    default:
      return `Thank you for contacting Freshkart! We will get back to you soon.`;
  }
};

// Email setup instructions
export const EMAIL_SETUP_INSTRUCTIONS = {
  title: "Email Configuration Required",
  steps: [
    "1. Create an account at https://www.emailjs.com/",
    "2. Add your email service (Gmail, Outlook, etc.)",
    "3. Create an email template with variables: {{to_name}}, {{from_name}}, {{subject}}, {{message}}",
    "4. Update the configuration in src/utils/emailService.ts",
    "5. Replace the placeholder values with your actual EmailJS credentials"
  ]
};