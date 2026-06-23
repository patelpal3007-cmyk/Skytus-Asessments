import React, { memo, useMemo } from 'react';
import Card from './Card';

const Services = memo(() => {
  const services = useMemo(
    () => [
      {
        id: 1,
        title: 'Web Design',
        description: 'Beautiful and responsive web designs tailored to your needs',
        icon: '🎨',
      },
      {
        id: 2,
        title: 'Development',
        description: 'High-quality development services using modern technologies',
        icon: '💻',
      },
      {
        id: 3,
        title: 'Consulting',
        description: 'Expert consulting to help you achieve your business goals',
        icon: '📊',
      },
      {
        id: 4,
        title: 'Mobile Apps',
        description: 'Native and cross-platform mobile applications',
        icon: '📱',
      },
      {
        id: 5,
        title: 'Cloud Solutions',
        description: 'Scalable cloud infrastructure and solutions',
        icon: '☁️',
      },
      {
        id: 6,
        title: 'Support & Maintenance',
        description: '24/7 support and maintenance for your applications',
        icon: '🛠️',
      },
    ],
    []
  );

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Our Services
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            We provide comprehensive solutions to help your business grow and succeed
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service) => (
            <Card
              key={service.id}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
});

Services.displayName = 'Services';

export default Services;
