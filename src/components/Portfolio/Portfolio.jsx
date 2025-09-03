import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlay } from 'react-icons/fi';
// Import placeholder images
import shortContent1 from '../../assets/images/portfolio/short-content1.png';
import shortContent2 from '../../assets/images/portfolio/short-content2.png';
import longContent1 from '../../assets/images/portfolio/long-content1.png';
import longContent2 from '../../assets/images/portfolio/long-content2.png';
import movie1 from '../../assets/images/portfolio/movie1.png';
import movie2 from '../../assets/images/portfolio/movie2.png';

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

  // Close modal with ESC key
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && isVideoModalOpen) {
        closeVideoModal();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isVideoModalOpen]);

  // Function to convert links to embeddable format
  const getEmbeddableUrl = (url, video) => {
    if (!url) return null;
    
    // Handle Instagram links
    if (url.includes('instagram.com') && video?.instagramUrl) {
      return video.instagramUrl;
    }
    
    // Handle Google Drive links
    const fileId = url.match(/\/d\/(.*?)\//)?.[1];
    return fileId ? `https://drive.google.com/file/d/${fileId}/preview` : url;
  };

  const portfolioData = {
    short: [
      {
        id: 1,
        title: "Short Form Content 1",
        description: "Dynamic short-form content with trending effects",
        thumbnail: shortContent1,
        videoUrl: "https://drive.google.com/file/d/1vatN8jiHH_gxve5ORzyeV0cfcKcGNjvo/view"
      },
      {
        id: 2,
        title: "Short Form Content 2", 
        description: "Engaging vertical content for social media",
        thumbnail: shortContent2,
        videoUrl: "https://drive.google.com/file/d/1wD9wUsMrLN170QxjXhvzpU59zJiy33ow/view?usp=sharing"
      }
    ],
    long: [
      {
        id: 1,
        title: "Long Form Content 1",
        description: "Cinematic storytelling with professional editing",
        thumbnail: longContent1,
        videoUrl: "https://drive.google.com/file/d/1WpFJKUWc_AqJmgbUgKlRQp8-UsfPkv65/view?usp=sharing"
      },
      {
        id: 2,
        title: "Long Form Content 2",
        description: "Engaging narrative with cinematic flow and pacing",
        thumbnail: longContent2,
        videoUrl: "https://drive.google.com/file/d/1Bl8iEG7ppYsyGl5PRnhRnweBcNHzJNmD/view?usp=sharing"
      }
    ],
    movie: [
      {
        id: 1,
        title: "Cinematic Movie Edit 1",
        description: "Professional movie-style editing with dramatic pacing",
        thumbnail: movie1,
        videoUrl: "https://www.instagram.com/p/DNxxWeoUOwS/",
        instagramUrl: "https://www.instagram.com/p/DNxxWeoUOwS/embed"
      },
      {
        id: 2,
        title: "Cinematic Movie Edit 2",
        description: "Narrative storytelling with professional color grading",
        thumbnail: movie2,
        videoUrl: "https://drive.google.com/file/d/1P1cRa7laxV0B-Yq0m7xUzOmFN44-SPKX/view?usp=drive_link"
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

        {/* Portfolio Grid */}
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
                  {video.videoUrl && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button 
                        onClick={() => openVideoModal(video)}
                        className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center backdrop-blur-sm hover:scale-110 transition-transform duration-300"
                      >
                        <FiPlay className="w-6 h-6 text-black ml-1" />
                      </button>
                    </div>
                  )}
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

        {/* Note about portfolio content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <p className="text-slate-400 glass px-8 py-4 rounded-full inline-block">
            * Portfolio showcasing different content formats
          </p>
        </motion.div>

      </div>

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
              className={`relative bg-black rounded-2xl overflow-hidden ${
                selectedVideo.instagramUrl 
                  ? 'max-w-md w-full aspect-[4/5]'  // Instagram aspect ratio (smaller)
                  : 'max-w-4xl w-full aspect-video'  // Regular video aspect ratio
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={closeVideoModal}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors duration-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Video iframe */}
              <iframe
                src={getEmbeddableUrl(selectedVideo.videoUrl, selectedVideo)}
                className="w-full h-full"
                title={selectedVideo.title}
                frameBorder="0"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Portfolio;
