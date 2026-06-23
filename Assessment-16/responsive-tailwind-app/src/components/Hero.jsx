import React, { memo } from 'react';

const Hero = memo(() => {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 sm:py-20 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
            Welcome to Our Platform
          </h1>

          <p className="text-base sm:text-lg lg:text-xl mb-6 sm:mb-8 max-w-2xl mx-auto text-blue-100 leading-relaxed">
            Create amazing responsive websites with Tailwind CSS and React. Build fast, scalable, and beautiful web applications with modern technologies.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
            <a
              href="#services"
              className="w-full sm:w-auto inline-flex justify-center items-center bg-white text-blue-600 px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 shadow-lg"
            >
              Get Started
            </a>
            <a
              href="#about"
              className="w-full sm:w-auto inline-flex justify-center items-center border-2 border-white text-white px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-200"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
});

Hero.displayName = 'Hero';

export default Hero;
