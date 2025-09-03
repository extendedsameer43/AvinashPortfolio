import React from 'react';
import { motion } from 'framer-motion';
import { SiAdobeaftereffects, SiAdobepremierepro } from 'react-icons/si';
import { FaVideo, FaCut, FaFilm } from 'react-icons/fa';

const WorkExperience = () => {
  const tools = [
    { 
      name: 'After Effects', 
      color: 'from-purple-500 to-pink-500',
      icon: <SiAdobeaftereffects className="w-6 h-6 mr-2" />
    },
    { 
      name: 'Premiere Pro', 
      color: 'from-blue-500 to-purple-500',
      icon: <SiAdobepremierepro className="w-6 h-6 mr-2" />
    },
    { 
      name: 'CapCut', 
      color: 'from-green-500 to-blue-500',
      icon: <FaCut className="w-6 h-6 mr-2" />
    },
    { 
      name: 'Final Cut Pro', 
      color: 'from-yellow-500 to-orange-500',
      icon: <FaVideo className="w-6 h-6 mr-2" />
    },
    { 
      name: 'DaVinci Resolve', 
      color: 'from-red-500 to-pink-500',
      icon: <FaFilm className="w-6 h-6 mr-2" />
    },
  ];

  return (
    <section id="work" className="py-16 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Work Experience</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="glass-card max-w-4xl mx-auto mb-10"
        >
          <p className="text-lg md:text-xl accent-text leading-relaxed mb-8">
            With over 5 years of hands-on experience, I've worked across a wide
            range of projects including cinematic edits, content creation,
            Instagram reels, branded promos, and event coverage. I specialize in
            storytelling through visuals, sound, and pacing — delivering quality work.
          </p>
          
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="inline-block glass px-8 py-4 rounded-full"
            >
              <span className="text-3xl font-bold gradient-text">1000+</span>
              <span className="pearl-text ml-2">Projects Delivered</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Tools Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold mb-8 accent-text">Tools I Master</h3>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {tools.map((tool, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                viewport={{ once: true }}
                className={`glass px-4 sm:px-6 py-2 sm:py-3 rounded-full hover:scale-105 transition-all duration-300 cursor-pointer group flex items-center`}
              >
                <div className={`bg-gradient-to-r ${tool.color} bg-clip-text text-transparent group-hover:text-white transition-all duration-300`}>
                  {tool.icon}
                </div>
                <span className={`font-medium text-sm sm:text-base bg-gradient-to-r ${tool.color} bg-clip-text text-transparent group-hover:text-white transition-all duration-300`}>
                  {tool.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WorkExperience;
