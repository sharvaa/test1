import React from 'react'
import { motion } from 'framer-motion'

const VideoSection = () => {
  return (
    <motion.section 
      id="video"
      className="video-section"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1 }}
    >
      <div className="video-content">
        <motion.div 
          className="video-top"
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img 
            src="https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-02/MhkGPoW0gq.png" 
            alt="Video Section Top"
          />
        </motion.div>
        
        <motion.div 
          className="video-bottom"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <img 
            src="https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-02/L5pzGu63JG.png" 
            alt="Video Section Bottom"
          />
        </motion.div>
      </div>
    </motion.section>
  )
}

export default VideoSection
