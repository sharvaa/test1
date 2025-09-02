import React from 'react'
import { motion } from 'framer-motion'
import HeroSection from './HeroSection'
import ServiceCategories from './ServiceCategories'
import FeaturedServices from './FeaturedServices'
import VideoSection from './VideoSection'
import Footer from './Footer'

const MainPage = ({ scrollToSection }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  return (
    <motion.main
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="main-page"
    >
      <HeroSection />
      <ServiceCategories />
      <FeaturedServices />
      <VideoSection />
      <Footer />
    </motion.main>
  )
}

export default MainPage
