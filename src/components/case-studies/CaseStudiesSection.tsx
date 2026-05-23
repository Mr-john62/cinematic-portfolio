'use client'

import { motion } from 'framer-motion'

import {
  FaChartLine,
  FaBullhorn,
  FaWhatsapp,
} from 'react-icons/fa'

const caseStudies = [
  {
    title: 'REAL ESTATE META ADS',
    result: '12K+ LEADS GENERATED',
    desc: 'Built high-converting Meta Ads campaigns for real estate projects with strong lead quality and scalable ROAS.',
    icon: <FaChartLine />,
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'SOCIAL MEDIA GROWTH',
    result: '+240% ENGAGEMENT',
    desc: 'Created branding and content strategies that improved engagement and audience reach significantly.',
    icon: <FaBullhorn />,
    color: 'from-cyan-500 to-blue-500',
  },
  {
    title: 'WHATSAPP AUTOMATION',
    result: '40% FASTER RESPONSES',
    desc: 'Implemented WhatsApp automation workflows for lead nurturing and customer communication systems.',
    icon: <FaWhatsapp />,
    color: 'from-green-400 to-cyan-500',
  },
]

export default function CaseStudiesSection() {
  return (
    <section
      id='campaigns'
      className='relative py-32 px-6 bg-[#070707] overflow-hidden'
    >

      {/* Glow Effects */}
      <div className='absolute top-0 right-0 w-[400px] h-[400px] bg-pink-500/20 blur-[120px]' />

      <div className='absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-500/20 blur-[120px]' />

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
            CASE STUDIES
          </p>

          <h2 className='text-5xl md:text-6xl font-black leading-tight uppercase'>

            REAL RESULTS
            <span className='block bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 text-transparent bg-clip-text'>
              REAL GROWTH
            </span>

          </h2>

        </motion.div>

        {/* Cards */}
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>

          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className='glow-hover relative overflow-hidden rounded-[35px] border border-white/10 bg-white/5 backdrop-blur-xl p-8'
            >

              {/* Hover Glow */}
              <div
                className={`absolute inset-0 opacity-0 hover:opacity-20 transition duration-500 bg-gradient-to-br ${study.color}`}
              />

              {/* Icon */}
              <div
                className={`w-20 h-20 rounded-3xl bg-gradient-to-r ${study.color} flex items-center justify-center text-white text-4xl shadow-lg mb-8`}
              >
                {study.icon}
              </div>

              {/* Content */}
              <div className='relative z-10'>

                <h3 className='text-2xl font-black uppercase mb-4'>
                  {study.title}
                </h3>

                <h4 className='text-cyan-400 text-xl font-bold mb-6 uppercase'>
                  {study.result}
                </h4>

                <p className='text-white/60 leading-relaxed uppercase'>
                  {study.desc}
                </p>

                {/* Button */}
                <button
                  className={`mt-8 px-6 py-3 rounded-full bg-gradient-to-r ${study.color} text-white font-semibold uppercase hover:scale-105 transition duration-300`}
                >
                  VIEW DETAILS
                </button>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  )
}