import React from 'react'
import { motion } from 'framer-motion'

const BottomNav = ({ currentPage, setCurrentPage }) => {
  const navItems = [
    { id: 'main', label: 'Нүүр', icon: '🏠' },
    { id: 'services', label: 'Үйлчилгээ', icon: '🔧' },
    { id: 'chat', label: 'Чат', icon: '💬' },
    { id: 'notifications', label: 'Мэдэгдэл', icon: '🔔', badge: 4 },
    { id: 'profile', label: 'Профайл', icon: '👤' }
  ]

  return (
    <motion.nav 
      className="bottom-nav"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      {navItems.map((item) => (
        <motion.button
          key={item.id}
          className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
          onClick={() => setCurrentPage(item.id)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="nav-icon">
            <span>{item.icon}</span>
            {item.badge && (
              <motion.div 
                className="badge"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                {item.badge}
              </motion.div>
            )}
          </div>
          <span className="nav-label">{item.label}</span>
        </motion.button>
      ))}
    </motion.nav>
  )
}

export default BottomNav
