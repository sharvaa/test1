import React from 'react'
import { motion } from 'framer-motion'

const Footer = () => {
  const footerLinks = [
    'Цахим ур чадвар',
    'Оюутан цэс',
    'Чингис хааны иш хөрөг',
    'UB Map',
    'ЦЕГ-т хандах',
    'АТГ-т хандах'
  ]

  const socialIcons = [
    'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-02/ZeGbusgf6h.svg',
    'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-02/RpkGyHfPzm.svg',
    'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-02/hJUsMfCkCx.svg',
    'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-02/wTFJXSfhcW.svg'
  ]

  return (
    <motion.footer 
      id="footer"
      className="footer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
    >
      <div className="footer-content">
        <motion.div 
          className="footer-links"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3>Бусад</h3>
          {footerLinks.map((link, index) => (
            <motion.a 
              key={index}
              href="#"
              className="footer-link"
              whileHover={{ x: 5, color: '#0068CC' }}
              transition={{ duration: 0.2 }}
            >
              {link}
            </motion.a>
          ))}
        </motion.div>
        
        <motion.div 
          className="footer-divider"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        />
        
        <motion.div 
          className="footer-social"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="social-icons">
            {socialIcons.map((icon, index) => (
              <motion.a 
                key={index}
                href="#"
                className="social-icon"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <img src={icon} alt={`Social ${index + 1}`} />
              </motion.a>
            ))}
          </div>
          <p className="copyright">© Бүх эрх хуулиар хамгаалагдсан 2025 он.</p>
        </motion.div>
      </div>
    </motion.footer>
  )
}

export default Footer
