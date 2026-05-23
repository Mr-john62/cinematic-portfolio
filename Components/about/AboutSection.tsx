'use client'

import { motion } from 'framer-motion'

const skills = [
  'Meta Ads',
  'Lead Generation',
  'Social Media Marketing',
  'WhatsApp Automation',
  'SEO',
  'Content Strategy',
  'Canva Designing',
  'AI Automation',
]

export default function AboutSection() {
  return (
    <section
      id='about'
      className='relative py-32 px-6 overflow-hidden bg-[#070707]'
    >

      {/* Glow Effects */}
      <div className='absolute top-0 left-0 w-[400px] h-[400px] bg-pink-500/20 blur-[120px]' />

      <div className='absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-500/20 blur-[120px]' />

      <div className='max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10'>

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <p className='uppercase tracking-[0.4em] text-sm text-cyan-400 mb-6'>
            About Me
          </p>

          <h2 className='text-5xl md:text-6xl font-black leading-tight mb-8'>
            Performance Marketing
            <span className='block bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 text-transparent bg-clip-text'>
              With Creative Strategy
            </span>
          </h2>

          <p className='text-white/70 text-lg leading-relaxed mb-8'>
            I’m a Digital Marketing Specialist focused on
            performance marketing, Meta Ads, lead generation,
            branding, AI automation, and scalable growth strategies.
          </p>

          <p className='text-white/60 leading-relaxed'>
            Experienced in building high-converting campaigns
            for real estate, education, finance, and sports brands.
            I combine data-driven marketing with modern creative execution
            to drive engagement, leads, and business growth.
          </p>

          {/* Stats */}
          <div className='grid grid-cols-2 gap-6 mt-12'>

            <div className='bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6'>
              <h3 className='text-4xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text'>
                12K+
              </h3>

              <p className='text-white/60 mt-2'>
                Leads Generated
              </p>
            </div>

            <div className='bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6'>
              <h3 className='text-4xl font-black bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text'>
                8.4X
              </h3>

              <p className='text-white/60 mt-2'>
                Campaign ROAS
              </p>
            </div>

          </div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className='relative'
        >

          {/* Main Card */}
          <div className='relative bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[40px] p-10 shadow-2xl overflow-hidden'>

            {/* Background Glow */}
            <div className='absolute top-[-100px] right-[-100px] w-[250px] h-[250px] bg-purple-500/20 rounded-full blur-[100px]' />

            <div className='absolute bottom-[-100px] left-[-100px] w-[250px] h-[250px] bg-cyan-500/20 rounded-full blur-[100px]' />

            <div className='relative z-10'>

              {/* Header */}
              <div className='flex items-center justify-between mb-10'>

                <div>
                  <p className='text-white/50 text-sm uppercase tracking-[0.2em]'>
                    DIGITAL MARKETING SPECIALIST
                  </p>

                  <h3 className='text-3xl md:text-4xl font-black mt-3 uppercase text-[#F8FAFC]'>
                    ALLANI SAI ROHITH
                  </h3>
                </div>

                {/* ICON BOX */}
                <div className='w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 flex items-center justify-center text-white text-3xl shadow-lg'>
                  📈
                </div>

              </div>

              {/* Skills Grid */}
              <div className='grid grid-cols-2 gap-5'>

                {skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className='bg-white/5 border border-white/10 rounded-2xl px-5 py-5 text-white/80 hover:border-cyan-400 transition duration-300 backdrop-blur-md'
                  >
                    {skill}
                  </motion.div>
                ))}

              </div>

              {/* Experience Card */}
              <div className='mt-10 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-white/10 rounded-3xl p-6 backdrop-blur-xl'>

                <p className='text-white/60 text-sm mb-2'>
                  Current Role
                </p>

                <h4 className='text-2xl font-bold'>
                  Digital Marketing Manager
                </h4>

                <p className='text-cyan-400 mt-2'>
                  GenNxt Realty • Hyderabad
                </p>

              </div>

            </div>
          </div>

        </motion.div>

      </div>
    </section>
  )
}