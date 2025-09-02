import React from 'react'
import { motion } from 'framer-motion'

const Header = () => {
  return (
    <motion.header 
      className="header"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="status-bar">
        <div className="tab-container">
          <div className="tab active">Иргэн</div>
          <div className="tab">Хуулийн этгээд</div>
          <div className="tab">Foreigner</div>
        </div>
      </div>
      
      <div className="header-content">
        <div className="logo-container">
          <div className="logo-box">
            <span className="logo-e">e</span>
          </div>
          <div className="logo-text">
            <span className="mongolia">mongolia</span>
            <span className="subtitle">Цахим үндэстэн</span>
          </div>
        </div>
        <div className="burger-menu">
          <div className="burger-line"></div>
          <div className="burger-line"></div>
          <div className="burger-line"></div>
        </div>
      </div>
    </motion.header>
  )
}

export default Header
