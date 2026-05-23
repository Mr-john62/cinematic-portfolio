'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const navLinks = [
  'About',
  'Skills',
  'Experience',
  'Contact',
]

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1 }}
      className='fixed top-0 left-0 w-full z-50'
    >

      <div className='max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between'>

        {/* LEFT SIDE */}
        <div className='flex items-center gap-3'>

          {/* PROFILE IMAGE */}
          <div className='relative w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-cyan-400 shadow-[0_0_25px_rgba(59,130,246,0.5)]'>

            <Image
              src='/profile.png'
              alt='ALLANI SAI ROHITH'
              fill
              className='object-cover'
            />

          </div>

          {/* NAME */}
          <div>

            <h1 className='text-lg md:text-3xl font-black uppercase text-[#F8FAFC] leading-tight'>
              ALLANI SAI ROHITH
            </h1>

            <p className='hidden md:block text-xs uppercase tracking-[0.3em] text-white/40 mt-1'>
              DIGITAL MARKETING SPECIALIST
            </p>

          </div>

        </div>

        {/* DESKTOP NAV */}
        <div className='hidden lg:flex items-center gap-10 bg-white/5 border border-white/10 backdrop-blur-xl px-8 py-4 rounded-full shadow-2xl'>

          {navLinks.map((link, index) => (
            <a
              key={index}
              href={`#${link.toLowerCase()}`}
              className='text-sm uppercase tracking-[0.2em] text-white/70 hover:text-cyan-400 transition duration-300'
            >
              {link}
            </a>
          ))}

        </div>

        {/* HIRE BUTTON */}
        <a
          href='https://wa.me/919347770260'
          target='_blank'
          className='hidden md:block px-5 py-3 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 text-white text-sm font-semibold hover:scale-105 transition duration-300 shadow-[0_0_30px_rgba(168,85,247,0.4)]'
        >
          HIRE ME
        </a>

      </div>

    </motion.nav>
  )
}