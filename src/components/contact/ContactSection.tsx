'use client'

import { motion } from 'framer-motion'

import {
  FaEnvelope,
  FaLinkedin,
  FaWhatsapp,
} from 'react-icons/fa'

export default function ContactSection() {
  return (
    <section
      id='contact'
      className='relative py-32 px-6 bg-[#070707] overflow-hidden'
    >

      {/* Glow Effects */}
      <div className='absolute top-0 left-0 w-[400px] h-[400px] bg-purple-500/20 blur-[120px]' />

      <div className='absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-500/20 blur-[120px]' />

      <div className='max-w-6xl mx-auto relative z-10'>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className='text-center mb-20'
        >

          <p className='uppercase tracking-[0.4em] text-sm text-cyan-400 mb-6'>
            CONTACT
          </p>

          <h2 className='text-5xl md:text-6xl font-black leading-tight uppercase'>

            LET’S BUILD
            <span className='block bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 text-transparent bg-clip-text'>
              SOMETHING GREAT
            </span>

          </h2>

          <p className='mt-8 text-white/60 text-lg max-w-2xl mx-auto leading-relaxed uppercase'>
            OPEN TO FREELANCE PROJECTS, DIGITAL MARKETING COLLABORATIONS,
            META ADS CAMPAIGNS, BRANDING, AND GROWTH STRATEGY OPPORTUNITIES.
          </p>

        </motion.div>

        {/* Contact Cards */}
        <div className='grid md:grid-cols-3 gap-8'>

          {/* EMAIL */}
          <motion.div
            whileHover={{ y: -10 }}
            className='bg-white/5 border border-white/10 backdrop-blur-xl rounded-[30px] p-8 text-center'
          >

            <div className='w-20 h-20 rounded-3xl bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-6 flex items-center justify-center text-white text-3xl shadow-lg'>
              <FaEnvelope />
            </div>

            <h3 className='text-2xl font-bold mb-4 uppercase'>
              EMAIL
            </h3>

            <p className='text-white/60 break-all uppercase'>
              allanisairohith33@gmail.com
            </p>

          </motion.div>

          {/* LINKEDIN */}
          <motion.div
            whileHover={{ y: -10 }}
            className='bg-white/5 border border-white/10 backdrop-blur-xl rounded-[30px] p-8 text-center'
          >

            <div className='w-20 h-20 rounded-3xl bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mb-6 flex items-center justify-center text-white text-3xl shadow-lg'>
              <FaLinkedin />
            </div>

            <h3 className='text-2xl font-bold mb-4 uppercase'>
              LINKEDIN
            </h3>

            <a
              href='https://linkedin.com'
              target='_blank'
              className='text-cyan-400 hover:text-cyan-300 transition uppercase'
            >
              CONNECT HERE
            </a>

          </motion.div>

          {/* WHATSAPP */}
          <motion.div
            whileHover={{ y: -10 }}
            className='bg-white/5 border border-white/10 backdrop-blur-xl rounded-[30px] p-8 text-center'
          >

            <div className='w-20 h-20 rounded-3xl bg-gradient-to-r from-green-400 to-cyan-500 mx-auto mb-6 flex items-center justify-center text-white text-3xl shadow-lg'>
              <FaWhatsapp />
            </div>

            <h3 className='text-2xl font-bold mb-4 uppercase'>
              WHATSAPP
            </h3>

            <a
              href='https://wa.me/919347770260'
              target='_blank'
              className='text-green-400 hover:text-green-300 transition uppercase'
            >
              CHAT NOW
            </a>

          </motion.div>

        </div>

        {/* CTA BUTTON */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className='mt-24 text-center'
        >

          <a
            href='https://wa.me/919347770260'
            target='_blank'
            className='inline-block px-10 py-5 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 text-white font-semibold text-lg hover:scale-105 transition duration-300 shadow-[0_0_50px_rgba(168,85,247,0.5)] uppercase'
          >
            LET’S WORK TOGETHER
          </a>

        </motion.div>

        {/* FOOTER */}
        <div className='mt-24 border-t border-white/10 pt-10 text-center text-white/40 text-sm uppercase'>
          © 2026 ALLANI SAI ROHITH • DIGITAL MARKETING SPECIALIST
        </div>

      </div>
    </section>
  )
}