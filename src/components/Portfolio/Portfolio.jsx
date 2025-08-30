import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlay } from 'react-icons/fi';

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState('long');
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const openVideoModal = (video) => {
    setSelectedVideo(video);
    setIsVideoModalOpen(true);
  };

  const closeVideoModal = () => {
    setIsVideoModalOpen(false);
    setSelectedVideo(null);
  };

  const portfolioData = {
    short: [
      {
        id: 1,
        title: "Short Form Content 1",
        description: "Dynamic short-form content with trending effects",
        thumbnail: "https://drive.google.com/thumbnail?id=1n0DBdf8AwgGHIbu-SSi4b-ydZqItL0q3&sz=w400-h600",
        videoUrl: "https://drive.google.com/file/d/1n0DBdf8AwgGHIbu-SSi4b-ydZqItL0q3/preview",
        driveId: "1n0DBdf8AwgGHIbu-SSi4b-ydZqItL0q3"
      },
      {
        id: 2,
        title: "Short Form Content 2", 
        description: "Engaging vertical content for social media",
        thumbnail: "https://drive.google.com/thumbnail?id=1RXarL6dHK7GfTGhYLX1k6VAgq4g1Z_SS&sz=w400-h600",
        videoUrl: "https://drive.google.com/file/d/1RXarL6dHK7GfTGhYLX1k6VAgq4g1Z_SS/preview",
        driveId: "1RXarL6dHK7GfTGhYLX1k6VAgq4g1Z_SS"
      }
    ],
    long: [
      {
        id: 1,
        title: "Long Form Content 1",
        description: "Cinematic storytelling with professional editing",
        thumbnail: "https://drive.google.com/thumbnail?id=1P1cRa7laxV0B-Yq0m7xUzOmFN44-SPKX&sz=w600-h400",
        videoUrl: "https://drive.google.com/file/d/1P1cRa7laxV0B-Yq0m7xUzOmFN44-SPKX/preview",
        driveId: "1P1cRa7laxV0B-Yq0m7xUzOmFN44-SPKX"
      },
      {
        id: 2,
        title: "Long Form Content 2",
        description: "Engaging narrative with cinematic flow and pacing",
        thumbnail: "https://drive.google.com/thumbnail?id=1WpFJKUWc_AqJmgbUgKlRQp8-UsfPkv65&sz=w600-h400",
        videoUrl: "https://drive.google.com/file/d/1WpFJKUWc_AqJmgbUgKlRQp8-UsfPkv65/preview",
        driveId: "1WpFJKUWc_AqJmgbUgKlRQp8-UsfPkv65"
      }
    ],
    movie: [
      {
        id: 1,
        title: "Cinematic Movie Edit 1",
        description: "Professional movie-style editing with dramatic pacing",
        thumbnail: "https://via.placeholder.com/600x400/0f0f0f/ffffff?text=Movie+Edit+1",
        videoUrl: "https://www.instagram.com/p/DNxxWeoUOwS/embed",
        instagramUrl: "https://www.instagram.com/p/DNxxWeoUOwS/"
      },
      {
        id: 2,
        title: "Cinematic Movie Edit 2",
        description: "Narrative storytelling with professional color grading",
        thumbnail: "https://via.placeholder.com/600x400/0f0f0f/ffffff?text=Movie+Edit+2",
        videoUrl: "https://www.instagram.com/p/DLXC5uwo-8D/embed",
        instagramUrl: "https://www.instagram.com/p/DLXC5uwo-8D/"
      }
    ]
  };

  const tabs = [
    { id: 'short', label: 'Short Form Content' },
    { id: 'long', label: 'Long Form Content' },
    { id: 'movie', label: 'Movie Edits' }
  ];

  return (
    <section id="portfolio" className="py-16 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Portfolio</h2>
          <p className="soft-text text-lg">Showcasing my best work across different formats</p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-10"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-full transition-all duration-300 font-medium ${
                activeTab === tab.id
                  ? 'glass-card gradient-text border-purple-500/50'
                  : 'glass soft-text hover:text-white hover:bg-white/12'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Video Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {portfolioData[activeTab].map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-portfolio group overflow-hidden p-6"
              >
                <div className="relative aspect-video mb-6 overflow-hidden rounded-2xl">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button 
                      onClick={() => openVideoModal(video)}
                      className="glass p-6 rounded-full hover:scale-110 transition-transform duration-300"
                    >
                      <FiPlay className="w-10 h-10 text-white ml-1" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View More Button for Short Form Content */}
        {activeTab === 'short' && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-8"
          >
            <a
              href="https://drive.google.com/drive/folders/1VJbaNOuzm-AO6DRr1pzdqiZbWeeyfkPA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center glass-card hover:scale-105 transition-all duration-300 px-8 py-4 text-lg font-medium gradient-text border-gradient group"
            >
              <span className="mr-2">View More Videos</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </motion.div>
        )}

        {/* View More Button for Long Form Content */}
        {activeTab === 'long' && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-8"
          >
            <a
              href="https://drive.google.com/drive/folders/1phK5kuXhujQ3eiiAfSueXZoF796QE0kV"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center glass-card hover:scale-105 transition-all duration-300 px-8 py-4 text-lg font-medium gradient-text border-gradient group"
            >
              <span className="mr-2">View More Videos</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </motion.div>
        )}

        {/* Note about dynamic content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <p className="text-slate-400 glass px-8 py-4 rounded-full inline-block">
            * Videos dynamically loaded from Google Drive
          </p>
        </motion.div>

        {/* Video Modal */}
        <AnimatePresence>
          {isVideoModalOpen && selectedVideo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
              onClick={closeVideoModal}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className={`relative max-w-4xl w-full glass-card p-6 ${
                  selectedVideo.instagramUrl ? 'aspect-square max-w-2xl' : 'aspect-video'
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={closeVideoModal}
                  className="absolute top-4 right-4 text-white hover:text-red-400 z-10 glass p-2 rounded-full transition-colors duration-200"
                >
                  ✕
                </button>
                <iframe
                  src={selectedVideo.videoUrl}
                  className="w-full h-full rounded-xl"
                  title={selectedVideo.title}
                  frameBorder="0"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  {...(selectedVideo.instagramUrl && {
                    width: "400",
                    height: "500"
                  })}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Portfolio;
