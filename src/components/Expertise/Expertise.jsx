import React from 'react';
import { motion } from 'framer-motion';

const Expertise = () => {
  const expertiseData = [
    {
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2m0 15v3m10-3v3m0-18V2M3 9h18M3 15h18" />
          <rect x="4" y="7" width="16" height="10" rx="1" strokeWidth={2} />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10l3 2-3 2z" />
        </svg>
      ),
      title: "Editing",
      description: "With a strong sense of rhythm, pacing, and narrative flow, I craft edits that not only look polished but also tell compelling stories."
    },
    {
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2h4a1 1 0 110 2h-1v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6H3a1 1 0 110-2h4zM6 6v12h12V6H6zm3-2V3h6v1H9zm0 4h6v2H9V8zm0 4h6v2H9v-2z" />
        </svg>
      ),
      title: "Content Creation",
      description: "From ideation to execution, I specialize in building content that performs — whether it's social media content, Instagram Reels, or brand promos."
    },
    {
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: "Cinematography",
      description: "I'm currently building my skills in cinematography, I focus on framing, natural light, and smooth camera movement."
    }
  ];

  return (
    <section id="expertise" className="py-16 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Expertise</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {expertiseData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="glass-card group hover:shadow-2xl hover:shadow-purple-500/20 text-center"
            >
              <div className="mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
                <div className="text-purple-400 hover:text-blue-400 transition-colors duration-300">
                  {item.icon}
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 accent-text group-hover:gradient-text transition-all duration-300">
                {item.title}
              </h3>
              <p className="text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
