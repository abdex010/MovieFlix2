
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0f171e] py-8">
      <div className="text-center">
        <div className="mb-4">
            <h2 className="text-2xl font-bold text-white">
                <span className="text-red-600">Movie</span>Flix
            </h2>
        </div>
        <div className="flex justify-center space-x-6 text-sm text-gray-400 mb-4">
          <a href="#" className="hover:text-white transition-colors duration-200">Terms and Privacy Notice</a>
          <a href="#" className="hover:text-white transition-colors duration-200">Send us feedback</a>
          <a href="#" className="hover:text-white transition-colors duration-200">Help</a>
        </div>
        <p className="text-xs text-gray-500">
          © 1996-2024, MovieFlix.com, Inc. or its affiliates
        </p>
      </div>
    </footer>
  );
};

export default Footer;