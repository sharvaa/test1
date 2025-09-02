import React from 'react'
import { motion } from 'framer-motion'

const ServiceCategories = () => {
  const services = [
    {
      id: 1,
      title: 'Эрүүл мэнд',
      icon: 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-02/m2f4ry1mup.png'
    },
    {
      id: 2,
      title: 'Лавлагаа , тодорхойлолт',
      icon: 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-02/fVcUATenwK.png'
    },
    {
      id: 3,
      title: 'Газар, үл хөдлөх эд хөрөнгө',
      icon: 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-02/y1KLJ43C6k.png'
    },
    {
      id: 4,
      title: 'Зөвшөөрөл, тодорхойлолт, дүгнэлт акт',
      icon: 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-02/SUt1vw6iQ9.png'
    },
    {
      id: 5,
      title: 'Бичиг баримт захиалга, үйлчилгээ',
      icon: 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-02/g8kbDdfDtf.png'
    },
    {
      id: 6,
      title: 'Нийтлэг хэрэглээ',
      icon: 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-02/BQZWhBdw1j.png'
    },
    {
      id: 7,
      title: 'Бүртгэл шилжилт хөдөлгөөн',
      icon: 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-02/Qs6CEwLz1G.png'
    },
    {
      id: 8,
      title: 'Аюулгүй байдал, батлан хамгаалах',
      icon: 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-02/8CVFDT7vN7.png'
    },
    {
      id: 9,
      title: 'Хөдөлмөр эрхлэлт нийгмийн хамгаалал',
      icon: 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-02/eLpoAt0hAD.png'
    },
    {
      id: 10,
      title: 'Нийслэл. аймаг',
      icon: 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-02/PQYtXg4C4i.png'
    },
    {
      id: 11,
      title: 'Яам',
      icon: 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-09-02/5j8TrRFF25.png'
    }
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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100
      }
    }
  }

  return (
    <motion.section 
      id="services"
      className="service-categories"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.h2 
        className="section-title"
        variants={itemVariants}
      >
        Үйлчилгээний ангилалууд
      </motion.h2>
      
      <motion.div className="services-grid" variants={containerVariants}>
        {services.map((service) => (
          <motion.div
            key={service.id}
            className="service-card"
            variants={itemVariants}
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="service-icon">
              <img src={service.icon} alt={service.title} />
            </div>
            <h3 className="service-title">{service.title}</h3>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  )
}

export default ServiceCategories
