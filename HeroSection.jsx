import React from 'react'
import { motion } from 'framer-motion'

const HeroSection = () => {
  return (
    <motion.section 
      id="hero"
      className="hero-section"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="hero-image">
        <img 
          src="https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-02/jrNEy47EA8.png" 
          alt="E-Mongolia Hero"
        />
      </div>
    </motion.section>
  )
}

export default HeroSection
