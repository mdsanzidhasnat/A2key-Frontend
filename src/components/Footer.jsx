import React from 'react';
import { Facebook } from 'lucide-react';

const PinterestIcon = ({ className = '' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    role="img"
  >
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" fill="none" />
    <text
      x="50%"
      y="52%"
      dominantBaseline="middle"
      textAnchor="middle"
      fontSize="10"
      fontFamily="Arial, Helvetica, sans-serif"
      fill="currentColor"
    >
      P
    </text>
  </svg>
);

const RedditIcon = ({ className = '' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    role="img"
  >
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" fill="none" />
    <text
      x="50%"
      y="52%"
      dominantBaseline="middle"
      textAnchor="middle"
      fontSize="10"
      fontFamily="Arial, Helvetica, sans-serif"
      fill="currentColor"
    >
      r
    </text>
  </svg>
);

/* New: WhatsApp icon */
const WhatsappIcon = ({ className = '' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    role="img"
  >
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.2" fill="none" />
    {/* chat bubble tail */}
    <path
      d="M8.8 16.8c.6.2 1.3.3 2 .3 4.8 0 7.5-4.1 7.5-7.5S15.6 2.9 10.8 2.9 3.3 7 3.3 11.3c0 .7.1 1.4.3 2"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    {/* phone handset simplified */}
    <path
      d="M9.2 11.8c.5.9 1.6 2 2.5 2.4l.9-.9c.2-.2.5-.3.8-.2 1 .3 2 .9 2.8 1.7.2.2.2.5.1.8l-.6 1.6c-.1.3-.4.5-.7.4-2.2-.7-4-2.4-5.5-4s-3.2-3.3-4-5.5c-.1-.3 0-.6.3-.7l1.5-.6c.2-.1.6 0 .8.2.8.8 1.4 1.8 1.7 2.8.1.3 0 .6-.2.8l-.9.9z"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

/* New: Telegram icon */
const TelegramIcon = ({ className = '' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    role="img"
  >
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.2" fill="none" />
    {/* paper plane */}
    <path
      d="M6.5 12.2l11-5.2c.6-.3 1.2.3.9.9l-3.8 9.1c-.2.5-.9.7-1.3.3L11 15.2l-2.3 2.2c-.3.3-.9.1-1-.4L6.5 12.2z"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    {/* inner detail */}
    <path
      d="M7.2 11.9l6.8-3.1"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: [
      { name: 'Features', href: '#features' },
      { name: 'Pricing', href: '#pricing' },
      { name: 'Demo', href: '#demo' },
      { name: 'API Documentation', href: '#' }
    ],
    Company: [
      { name: 'About Us', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Blog', href: '#' },
      { name: 'Press Kit', href: '#' }
    ],
    Support: [
      { name: 'Help Center', href: '#' },
      { name: 'Contact Us', href: '#contact' },
      { name: 'Status Page', href: '#' },
      { name: 'Community', href: '#' }
    ],
    Legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
      { name: 'GDPR', href: '#' }
    ]
  };

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: 'https://www.facebook.com/a2keyofficial' },
    { name: 'Pinterest', icon: PinterestIcon, href: 'https://www.pinterest.com/a2keyofficlel/' },
    { name: 'Reddit', icon: RedditIcon, href: 'https://www.reddit.com/user/softwarekey12/' },
    {
      name: 'WhatsApp',
      icon: WhatsappIcon,
      // Use wa.me link format (no '+' or spaces). Number: +44 7577 321476 -> 447577321476
      href: 'https://wa.me/447577321476',
      title: 'WhatsApp +44 7577 321476',
      ariaLabel: 'WhatsApp +44 7577 321476'
    },
    {
      name: 'Telegram',
      icon: TelegramIcon,
      href: 'https://t.me/a2keyadmin',
      title: 'Telegram @a2keyadmin',
      ariaLabel: 'Telegram @a2keyadmin'
    }
  ];

  const scrollToSection = (sectionId) => {
    if (sectionId.startsWith('#')) {
      const element = document.getElementById(sectionId.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-gray-200 dark:bg-slate-900 text-gray-900 dark:text-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {/* Company Info */}
          <div className="col-span-2">
            <h3 className="text-2xl font-bold text-violet-600 dark:text-violet-400 mb-4">
              Add Store Wizard
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              Simplifying e-commerce store setup for businesses worldwide. 
              Launch your online store in minutes, not months.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-300 dark:bg-slate-700 hover:bg-violet-400 dark:hover:bg-violet-600 rounded-lg flex items-center justify-center transition-colors duration-200"
                    aria-label={social.ariaLabel || social.name}
                    title={social.title || social.name}
                  >
                    <Icon className="w-5 h-5 text-gray-800 dark:text-gray-200" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-gray-700 dark:text-gray-300 hover:text-violet-600 dark:hover:text-violet-400 transition-colors duration-200 text-left"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-300 dark:border-slate-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-600 dark:text-gray-400 text-sm">
              © {currentYear} Add Store Wizard. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;