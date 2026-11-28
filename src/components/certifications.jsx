import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

import c1 from '../assets/certificates/c1.webp';
import c2 from '../assets/certificates/c2.webp';
import c3 from '../assets/certificates/c3.webp';
import c4 from '../assets/certificates/c4.webp';
import c5 from '../assets/certificates/c5.webp';
import c6 from '../assets/certificates/c6.webp';

const Certifications = () => {
  const certificates = [c1, c2, c3, c4, c5, c6];
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handlePrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === 0 ? certificates.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === certificates.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="bg-blue-50 py-12 px-4 w-full">
      <div className="w-full max-w-7xl mx-auto">
        <h2 className="text-center text-xl md:text-2xl mb-10 uppercase text-gray-800">
          Certified By
        </h2>

        {/* Fixed justify-start on mobile so the first certificate doesn't get cut off when scrolling */}
        <div className="flex flex-nowrap overflow-x-auto justify-start md:justify-center items-center gap-4 md:gap-8 pb-4 hide-scroll-bar">
          {certificates.map((certImage, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="flex-shrink-0 flex items-center justify-center w-28 h-28 md:w-36 md:h-36 bg-white p-2 rounded shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label={`View certificate ${index + 1}`}
            >
              <img
                src={certImage}
                alt={`Certification ${index + 1}`}
                className="max-h-full max-w-full object-contain"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedIndex !== null && (
        <div
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-white rounded-2xl p-3 sm:p-5 shadow-2xl flex flex-col items-center"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              className="absolute -top-3 -right-3 bg-white text-gray-800 rounded-full p-2 shadow-lg hover:bg-gray-100 cursor-pointer"
              aria-label="Close preview"
            >
              <X size={20} />
            </button>

            {/* Previous / Next buttons */}
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 rounded-full p-2 shadow-md cursor-pointer"
              aria-label="Previous certificate"
            >
              <ChevronLeft size={22} />
            </button>

            <img
              src={certificates[selectedIndex]}
              alt={`Certification ${selectedIndex + 1}`}
              className="w-full max-h-[75vh] object-contain rounded-lg"
            />

            <button
              type="button"
              onClick={handleNext}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 rounded-full p-2 shadow-md cursor-pointer"
              aria-label="Next certificate"
            >
              <ChevronRight size={22} />
            </button>

            <p className="text-xs text-gray-500 mt-3">
              {selectedIndex + 1} / {certificates.length}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certifications;