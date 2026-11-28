import React from 'react';

const WhatsAppButton = () => {
  // Replace with your full phone number (country code + number, no '+' or spaces)
  // e.g., '919876543210' or '11234567890'
  const phoneNumber = '916396891927';
  
  // Optional default message
  const defaultMessage = encodeURIComponent('Hello! I would like to know more about your services.');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${defaultMessage}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-4 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-200 hover:scale-110 hover:shadow-xl sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
    >
      {/* WhatsApp SVG Icon */}
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 fill-current sm:h-8 sm:w-8"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M16 0c-8.837 0-16 7.163-16 16 0 2.825 0.738 5.488 2.05 7.825l-2.05 7.175 7.425-1.95c2.25 1.188 4.8 1.85 7.475 1.85 8.837 0 16-7.163 16-16s-7.163-16-16-16zM16 29.35c-2.438 0-4.725-0.638-6.725-1.763l-0.475-0.275-4.425 1.163 1.188-4.313-0.313-0.5c-1.25-1.988-1.925-4.325-1.925-6.763 0-7.363 6-13.35 13.375-13.35s13.375 5.988 13.375 13.35c0 7.363-6 13.35-13.375 13.35zM22.7 19.388c-0.363-0.188-2.163-1.063-2.5-1.188-0.338-0.125-0.588-0.188-0.838 0.188s-0.963 1.188-1.188 1.438c-0.213 0.25-0.438 0.288-0.8 0.1-0.363-0.188-1.538-0.563-2.925-1.8-1.088-0.963-1.813-2.15-2.025-2.513s-0.025-0.563 0.163-0.738c0.163-0.163 0.363-0.425 0.55-0.638s0.25-0.363 0.363-0.613c0.125-0.25 0.063-0.463-0.038-0.65s-0.838-2.025-1.15-2.775c-0.3-0.725-0.613-0.625-0.838-0.638s-0.475-0.013-0.725-0.013c-0.25 0-0.663 0.1-1.013 0.475s-1.338 1.3-1.338 3.175 1.375 3.688 1.563 3.938c0.2 0.25 2.7 4.125 6.55 5.788 0.913 0.4 1.625 0.638 2.188 0.813 0.925 0.288 1.763 0.25 2.425 0.15 0.738-0.113 2.163-0.888 2.475-1.75s0.313-1.6 0.213-1.75c-0.1-0.138-0.338-0.238-0.7-0.425z" />
      </svg>
    </a>
  );
};

export default WhatsAppButton;