import React, { memo } from 'react';

const About = memo(() => {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            About Our Work
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            We build responsive, high-performance interfaces with Tailwind CSS and React. Our focus is on reusable components, clean design, and modern development patterns.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: 'Responsive by default',
              description: 'Layouts adapt to all screen sizes using Tailwind responsive utilities.',
            },
            {
              title: 'Reusable UI',
              description: 'Components are built once and used throughout the app for consistency.',
            },
            {
              title: 'Performance focused',
              description: 'React memoization reduces re-renders and keeps the UI fast.',
            },
          ].map((item) => (
            <div key={item.title} className="bg-gray-50 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

About.displayName = 'About';

export default About;
