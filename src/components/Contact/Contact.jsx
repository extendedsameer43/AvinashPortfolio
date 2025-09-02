import React from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import { FaInstagram, FaTwitter } from 'react-icons/fa';

const Contact = () => {
  const contactInfo = [
    {
      icon: <FiPhone className="w-6 h-6" />,
      label: "Phone",
      value: "+91 7909573451",
      href: "tel:+917909573451"
    },
    {
      icon: <FiMail className="w-6 h-6" />,
      label: "Email",
      value: "avinashsomvanshi2003@gmail.com",
      href: "mailto:avinashsomvanshi2003@gmail.com"
    },
    {
      icon: <FiMapPin className="w-6 h-6" />,
      label: "Location",
      value: "INDIA",
      href: null
    }
  ];

  const socialLinks = [
    {
      icon: <FaInstagram className="w-6 h-6" />,
      label: "Instagram",
      handle: "avi7x._",
      href: "https://instagram.com/avi7x._"
    },
    {
      icon: <FaTwitter className="w-6 h-6" />,
      label: "Twitter",
      handle: "avi7x_",
      href: "https://twitter.com/avi7x_"
    }
  ];

  return (
    <section id="contact" className="py-16 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Get In Touch</h2>
          <p className="soft-text text-lg">Ready to bring your vision to life? Let's connect!</p>
        </motion.div>

        <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="glass-contact p-6 sm:p-8"
          >
            <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 accent-text">Contact Information</h3>
            <div className="space-y-4 sm:space-y-6">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-4 group"
                >
                  <div className="gradient-text group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-slate-500 text-sm">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="accent-text hover:gradient-text transition-all duration-300"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="accent-text">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Social Media */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="glass-contact p-6 sm:p-8"
          >
            <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 accent-text">Follow Me</h3>
            <div className="space-y-4 sm:space-y-6">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-4 group hover:scale-105 transition-all duration-300"
                >
                  <div className="gradient-text group-hover:scale-110 transition-transform duration-300">
                    {social.icon}
                  </div>
                  <div>
                    <p className="text-slate-500 text-sm">{social.label}</p>
                    <p className="accent-text group-hover:gradient-text transition-all duration-300">
                      {social.handle}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Call to Action */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              viewport={{ once: true }}
              className="mt-6 sm:mt-8 p-4 sm:p-6 glass rounded-xl sm:rounded-2xl"
            >
              <p className="soft-text text-center text-sm">
                Drop me a message and let's discuss your next project!
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
