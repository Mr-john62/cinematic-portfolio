'use client'

import { motion } from 'framer-motion'

import {
  FaFacebook,
  FaWhatsapp,
  FaSearchengin,
  FaBullhorn,
  FaRobot,
  FaChartLine,
} from 'react-icons/fa'

const services = [
  {
    title: 'Meta Ads',
    desc: 'High-converting paid campaigns focused on lead generation and ROAS.',
    color: 'from-purple-500 to-pink-500',
    icon: <FaFacebook size={32} />,
  },
  {
    title: 'Lead Generation',
    desc: 'Scalable strategies to generate qualified leads and improve conversions.',
    color: 'from-cyan-500 to-blue-500',
    icon: <FaChartLine size={32} />,
  },
  {
    title: 'Social Media Growth',
    desc: 'Content strategies designed to increase reach and engagement.',
    color: 'from-pink-500 to-orange-400',
    icon: <FaBullhorn size={32} />,
  },
  {
    title: 'SEO Optimization',
    desc: 'Improve rankings, visibility, and organic traffic growth.',
    color: 'from-green-400 to-cyan-500',
    icon: <FaSearchengin size={32} />,
  },
  {
    title: 'AI Automation',
    desc: 'Smart automation systems for WhatsApp, funnels, and campaigns.',
    color: 'from-indigo-500 to-purple-500',
    icon: <FaRobot size={32} />,
  },
  {
    title: 'Brand Strategy',
    desc: 'Creative branding and marketing positioning for modern businesses.',
    color: 'from-yellow-400 to-pink-500',
    icon: <FaWhatsapp size={32} />,
  },
]

export default function ServicesSection() {
  return (
    <section
      id='skills'
      className='relative py-32 px-6 bg-[#070707] overflow-hidden'
    >

      {/* Glow Background */}
      <div className='absolute top-0 right-0 w-[400px] h-[400px] bg-cyan-500/20 blur-[120px]' />

      <div className='absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/20 blur-[120px]' />

      <div className='max-w-7xl mx-auto relative z-10'>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className='text-center mb-20'
        >

          <p className='uppercase tracking-[0.4em] text-sm text-cyan-400 mb-6'>
            Expertise
          </p>

          <h2 className='text-5xl md:text-6xl font-black leading-tight'>

            Digital Marketing
            <span className='block bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 text-transparent bg-clip-text'>
              Services & Skills
            </span>

          </h2>

        </motion.div>

        {/* Cards */}
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>

          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className='relative group overflow-hidden rounded-[30px] border border-white/10 bg-white/5 backdrop-blur-xl p-8'
            >

              {/* Hover Glow */}
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition duration-500 bg-gradient-to-br ${service.color}`}
              />

              {/* Icon */}
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.color} mb-8 flex items-center justify-center text-white shadow-lg`}
              >
                {service.icon}
              </div>

              {/* Title */}
              <h3 className='text-2xl font-bold mb-4 relative z-10'>
                {service.title}
              </h3>

              {/* Description */}
              <p className='text-white/60 leading-relaxed relative z-10'>
                {service.desc}
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  )
}