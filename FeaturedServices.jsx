import React from 'react'
import { motion } from 'framer-motion'

const FeaturedServices = () => {
  return (
    <motion.section 
      id="featured"
      className="featured-services"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
    >
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Онцлох үйлчилгээнүүд
      </motion.h2>
      
      <div className="featured-content">
        <motion.div 
          className="featured-image"
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <img 
            src="https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-02/Gswu65tvDL.png" 
            alt="Featured Services"
          />
        </motion.div>
        
        <motion.div 
          className="video-prompt"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="prompt-content">
            <span className="code-icon">&lt;&gt;</span>
            <span className="prompt-text">E-Mongolia систем яаж ажилладаг вэ?</span>
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}

export default FeaturedServices
