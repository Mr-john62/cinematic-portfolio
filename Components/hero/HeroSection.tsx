'use client'

import { motion } from 'framer-motion'

import {
  FaChartLine,
} from 'react-icons/fa'

export default function HeroSection() {
  return (
    <section className='relative min-h-screen overflow-hidden bg-[#070707] text-white flex items-center justify-center px-4 md:px-6'>

      {/* BACKGROUND GLOW */}
      <div className='absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[140px]' />

      <div className='absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-cyan-500/30 rounded-full blur-[140px]' />

      {/* GRID EFFECT */}
      <div className='absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#ffffff22_1px,transparent_1px),linear-gradient(to_bottom,#ffffff22_1px,transparent_1px)] bg-[size:60px_60px]' />

      <div className='relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 lg:gap-20 items-center pt-28 md:pt-0'>

        {/* LEFT CONTENT */}
        <div>

          {/* TOP TEXT */}
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className='uppercase tracking-[0.25em] md:tracking-[0.4em] text-xs md:text-sm text-cyan-400 mb-6'
          >
                      </motion.p>

          {/* HEADING */}
          <motion.h1
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className='text-4xl sm:text-5xl md:text-7xl font-black leading-tight uppercase'
          >

            I BUILD

            <span className='block bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 text-transparent bg-clip-text'>
              BRANDS THAT
            </span>

            CONVERT.

          </motion.h1>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className='mt-8 text-base md:text-lg text-white/70 max-w-xl leading-relaxed uppercase'
          >
            DIGITAL MARKETING SPECIALIST FOCUSED ON META ADS,
            LEAD GENERATION, AI AUTOMATION, BRANDING,
            AND SCALABLE GROWTH STRATEGIES.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className='mt-10 flex flex-wrap gap-4 md:gap-5'
          >

            {/* VIEW CAMPAIGNS */}
            <a
              href='#skills'
              className='glow-hover px-6 md:px-8 py-3 md:py-4 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-semibold hover:scale-105 transition duration-300 shadow-[0_0_40px_rgba(168,85,247,0.5)] uppercase text-sm md:text-base'
            >
              VIEW CAMPAIGNS
            </a>

            {/* LET'S WORK */}
            <a
              href='#contact'
              className='glow-hover px-6 md:px-8 py-3 md:py-4 rounded-full border border-white/20 backdrop-blur-md hover:border-cyan-400 transition duration-300 uppercase text-sm md:text-base'
            >
              LET’S WORK
            </a>

          </motion.div>

        </div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className='relative'
        >

          {/* MAIN CARD */}
          <div className='relative bg-white/5 border border-white/10 backdrop-blur-xl rounded-[30px] md:rounded-[40px] p-6 md:p-8 shadow-2xl'>

            <div className='flex items-center justify-between mb-10'>

              <div>

                <p className='text-white/50 text-xs md:text-sm uppercase'>
                  Campaign Performance
                </p>

                <h3 className='text-2xl md:text-3xl font-bold mt-2'>
                  +320%
                </h3>

              </div>

              {/* ICON BOX */}
              <div className='w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center text-white text-2xl md:text-3xl shadow-lg'>
                <FaChartLine />
              </div>

            </div>

            {/* CHART */}
            <div className='space-y-4'>

              <div className='h-3 md:h-4 bg-white/10 rounded-full overflow-hidden'>
                <div className='h-full w-[90%] bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full' />
              </div>

              <div className='h-3 md:h-4 bg-white/10 rounded-full overflow-hidden'>
                <div className='h-full w-[70%] bg-gradient-to-r from-pink-500 to-purple-500 rounded-full' />
              </div>

              <div className='h-3 md:h-4 bg-white/10 rounded-full overflow-hidden'>
                <div className='h-full w-[85%] bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full' />
              </div>

            </div>

            {/* STATS */}
            <div className='grid grid-cols-2 gap-4 md:gap-6 mt-10'>

              <div className='bg-white/5 rounded-2xl p-4 md:p-5 border border-white/10'>

                <p className='text-white/50 text-xs md:text-sm uppercase'>
                  Leads Generated
                </p>

                <h4 className='text-2xl md:text-3xl font-bold mt-2'>
                  12K+
                </h4>

              </div>

              <div className='bg-white/5 rounded-2xl p-4 md:p-5 border border-white/10'>

                <p className='text-white/50 text-xs md:text-sm uppercase'>
                  ROAS
                </p>

                <h4 className='text-2xl md:text-3xl font-bold mt-2'>
                  8.4X
                </h4>

              </div>

            </div>

          </div>

          {/* FLOATING CARD 1 */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className='floating absolute -top-6 md:-top-10 -left-2 md:-left-10 bg-purple-500/20 border border-purple-400/30 backdrop-blur-xl rounded-2xl px-4 md:px-6 py-3 md:py-4 glow-hover'
          >

            <p className='text-xs md:text-sm text-white/70 uppercase'>
              Meta Ads
            </p>

            <h4 className='text-lg md:text-2xl font-bold'>
              HIGH CTR
            </h4>

          </motion.div>

          {/* FLOATING CARD 2 */}
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ repeat: Infinity, duration: 5 }}
            className='floating absolute -bottom-6 md:-bottom-10 -right-2 md:-right-10 bg-cyan-500/20 border border-cyan-400/30 backdrop-blur-xl rounded-2xl px-4 md:px-6 py-3 md:py-4 glow-hover'
          >

            <p className='text-xs md:text-sm text-white/70 uppercase'>
              Lead Growth
            </p>

            <h4 className='text-lg md:text-2xl font-bold'>
              +240%
            </h4>

          </motion.div>

        </motion.div>

      </div>
    </section>
  )
}