import React, { useState, useRef } from 'react'
import { Routes, Route } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import MainPage from './components/MainPage'
import ProfilePage from './components/ProfilePage'
import FloatingNav from './components/FloatingNav'
import BottomNav from './components/BottomNav'
import './styles.css'

function App() {
  const [currentPage, setCurrentPage] = useState('main')
  const scrollRef = useRef(null)

  const pageVariants = {
    initial: { x: '100%', opacity: 0 },
    in: { x: 0, opacity: 1 },
    out: { x: '-100%', opacity: 0 }
  }

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.5
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  return (
    <div className="app-container">
      <Header />
      
      <div className="scroll-container" ref={scrollRef}>
        <AnimatePresence mode="wait">
          {currentPage === 'main' && (
            <motion.div
              key="main"
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <MainPage scrollToSection={scrollToSection} />
            </motion.div>
          )}
          
          {currentPage === 'profile' && (
            <motion.div
              key="profile"
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <ProfilePage />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <FloatingNav scrollToSection={scrollToSection} />
      <BottomNav currentPage={currentPage} setCurrentPage={setCurrentPage} />
    </div>
  )
}

export default App
