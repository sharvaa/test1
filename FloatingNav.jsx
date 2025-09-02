import React from 'react'
import { motion } from 'framer-motion'

const FloatingNav = ({ scrollToSection }) => {
  const navItems = [
    { id: 'hero', icon: '🏠' },
    { id: 'services', icon: '🔧' },
    { id: 'featured', icon: '⭐' },
    { id: 'video', icon: '📹' }
  ]

  return (
    <motion.div 
      className="floating-nav"
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 1 }}
    >
      {navItems.map((item, index) => (
        <motion.button
          key={item.id}
          className="nav-dot"
          onClick={() => scrollToSection(item.id)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ 
            duration: 0.3, 
            delay: 1.2 + index * 0.1,
            type: 'spring',
            stiffness: 200
          }}
        >
          <span style={{ fontSize: '18px' }}>{item.icon}</span>
        </motion.button>
      ))}
    </motion.div>
  )
}

export default FloatingNav
