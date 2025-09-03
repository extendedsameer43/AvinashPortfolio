import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-16 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">About Me</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="glass-card max-w-4xl mx-auto"
        >
          <p className="text-lg md:text-xl accent-text leading-relaxed">
            Hey, I am a freelance video editor and content creator based in India with
            major expertise in content editing, short-form content and reels editing. With 3 years of
            experience in content creation and freelancing, I have delivered 1000+
            projects on fiction, documentaries, infotainment & various other genres.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
