import React, { memo } from 'react';

const Footer = memo(() => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-gray-100 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Footer content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8 sm:mb-12">
          {/* About section */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold mb-4 text-white">About Us</h3>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              We specialize in building responsive, modern web applications using cutting-edge technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold mb-4 text-white">Quick Links</h3>
            <ul className="text-gray-400 space-y-2 text-sm sm:text-base">
              {['Home', 'Services', 'About', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="hover:text-white transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold mb-4 text-white">Contact</h3>
            <div className="text-gray-400 space-y-2 text-sm sm:text-base">
              <p>
                <span className="font-semibold">Email:</span> info@example.com
              </p>
              <p>
                <span className="font-semibold">Phone:</span> +1 (555) 123-4567
              </p>
              <p>
                <span className="font-semibold">Address:</span> 123 Main St, City, State
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8 sm:pt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
            {/* Copyright */}
            <p className="text-center sm:text-left text-gray-400 text-xs sm:text-sm">
              &copy; {currentYear} Responsive Tailwind App. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex justify-center sm:justify-end gap-6">
              {['Twitter', 'Facebook', 'LinkedIn'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;
