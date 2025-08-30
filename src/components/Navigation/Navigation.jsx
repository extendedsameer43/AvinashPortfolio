import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaTwitter, FaEnvelope, FaPhone } from 'react-icons/fa';

const Navigation = () => {
  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Expertise', href: '#expertise' },
    { name: 'Work', href: '#work' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' }
  ];

  const socialLinks = [
    { 
      icon: FaInstagram, 
      href: 'https://instagram.com/avinashsingh', 
      label: 'Instagram',
      color: 'hover:text-pink-400'
    },
    { 
      icon: FaTwitter, 
      href: 'https://twitter.com/avinashsingh', 
      label: 'Twitter',
      color: 'hover:text-blue-400'
    },
    { 
      icon: FaEnvelope, 
      href: 'mailto:avinash@example.com', 
      label: 'Email',
      color: 'hover:text-green-400'
    },
    { 
      icon: FaPhone, 
      href: 'tel:+1234567890', 
      label: 'Phone',
      color: 'hover:text-purple-400'
    }
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="absolute top-0 left-0 right-0 z-50 pt-8 pb-4"
    >
      <div className="flex items-center justify-between pl-12 pr-12">
        {/* Left-aligned Navigation */}
        <div className="flex items-center space-x-8">
          {navItems.map((item, index) => (
            <motion.button
              key={item.name}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => scrollToSection(item.href)}
              className="soft-text hover:accent-text transition-all duration-300 font-medium hover:scale-105"
            >
              {item.name}
            </motion.button>
          ))}
        </div>

        {/* Right-aligned Social Icons */}
        <div className="flex items-center space-x-6">
          {socialLinks.map((social, index) => {
            const IconComponent = social.icon;
            return (
              <motion.a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : '_self'}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className={`soft-text ${social.color} transition-all duration-300 hover:scale-110 text-xl`}
                aria-label={social.label}
              >
                <IconComponent />
              </motion.a>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;
