import React from 'react'
import { motion } from 'framer-motion'

const ProfilePage = () => {
  const menuItems = [
    { title: 'Бичиг баримт', icon: '👤' },
    { title: 'Миний мэдээлэл', icon: '⭐' },
    { title: 'Авсан үйлчилгээ', icon: '📊' },
    { title: 'Төлбөрүүд', icon: '💳' },
    { title: 'Баталгаажуулалт', icon: '✓' }
  ]

  const actionItems = [
    { title: 'Имэйл', icon: '📧' },
    { title: 'Төхөөрөмжүүд', icon: '💻' },
    { title: 'Тохиргоо', icon: '⚙️' },
    { title: 'Талархал', icon: '💝' }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100
      }
    }
  }

  return (
    <motion.div 
      className="profile-page"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="profile-header" variants={itemVariants}>
        <div className="profile-avatar">
          <img 
            src="https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-02/sXcr9q6Xes.png" 
            alt="Profile Avatar"
          />
        </div>
        <div className="profile-info">
          <h2>А.ЭРДЭНЭСҮРЭН</h2>
          <p>111318951281@e-mongolia.mn</p>
        </div>
      </motion.div>

      <motion.div className="profile-divider" variants={itemVariants} />

      <motion.div className="profile-menu" variants={containerVariants}>
        {menuItems.map((item, index) => (
          <motion.div
            key={index}
            className="menu-item"
            variants={itemVariants}
            whileHover={{ 
              scale: 1.02,
              backgroundColor: '#f8f9fa'
            }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="menu-icon">{item.icon}</div>
            <span className="menu-title">{item.title}</span>
          </motion.div>
        ))}
      </motion.div>

      <motion.div className="profile-actions" variants={containerVariants}>
        {actionItems.map((item, index) => (
          <motion.div
            key={index}
            className="action-item"
            variants={itemVariants}
            whileHover={{ 
              scale: 1.02,
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
            }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="action-icon">{item.icon}</div>
            <span className="action-title">{item.title}</span>
          </motion.div>
        ))}
      </motion.div>

      <motion.div 
        className="logout-button"
        variants={itemVariants}
        whileHover={{ 
          scale: 1.02,
          backgroundColor: '#ff4757'
        }}
        whileTap={{ scale: 0.98 }}
      >
        <span>🚪</span>
        <span>Системээс гарах</span>
      </motion.div>
    </motion.div>
  )
}

export default ProfilePage
