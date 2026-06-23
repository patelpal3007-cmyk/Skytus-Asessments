import React, { memo } from 'react';

const Card = memo(({ title, description, icon }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 sm:p-8 hover:shadow-xl transition-shadow duration-300 transform hover:scale-105">
      <div className="text-5xl sm:text-6xl mb-4 text-center">{icon}</div>
      <h3 className="text-xl sm:text-2xl font-semibold mb-2 text-gray-800 text-center">
        {title}
      </h3>
      <p className="text-gray-600 text-center text-sm sm:text-base leading-relaxed">
        {description}
      </p>
    </div>
  );
});

Card.displayName = 'Card';

export default Card;
