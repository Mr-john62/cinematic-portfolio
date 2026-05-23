'use client'

import { motion } from 'framer-motion'

const experiences = [
  {
    company: 'GenNxt Realty',
    role: 'Digital Marketing Manager',
    period: 'Jan-2025 - Present',
    desc: 'Managing Meta Ads campaigns, lead generation systems, branding strategies, and AI-powered marketing workflows.',
    color: 'from-purple-500 to-pink-500',
  },
 {
    company: 'Infinity Code Nexus',
    role: 'Head Of Digital Marketing',
    period: 'May-2026 - Present',
    desc: 'Managing Meta Ads campaigns, lead generation systems, branding strategies, and AI-powered marketing workflows.',
    color: 'from-purple-500 to-pink-500',
  },

  {
    company: 'Elite Key Realty',
    role: 'Performance Marketer (Freelance)',
    period: 'Feb-2024 - Present',
    desc: 'Executed real estate lead generation campaigns and improved campaign performance through creative optimization.',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    company: 'ConnectLoanz',
    role: 'Performance Marketer (Freelance)',
    period: 'Dec-2025 - Apr-2026',
    desc: 'Handled social media campaigns, WhatsApp automation, and conversion-focused funnel strategies.',
    color: 'from-green-400 to-cyan-500',
  },
  {
    company: 'Sunsree Projects',
    role: 'Digital Marketing Executive',
    period: 'Sep-2022 - Dec-2024',
    desc: 'Worked on branding campaigns, social media management, and digital lead generation strategies for real estate projects.',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    company: 'Bsporty',
    role: 'Content & Social Media Manager',
    period: 'Sep-2024 - Apr-2025',
    desc: 'Managed social engagement campaigns and sports brand marketing initiatives.',
    color: 'from-pink-500 to-orange-400',
  },
]

export default function ExperienceSection() {
  return (
    <section
      id='experience'
      className='relative py-32 px-6 bg-[#070707] overflow-hidden'
    >

      {/* Glow Effects */}
      <div className='absolute top-0 left-0 w-[400px] h-[400px] bg-purple-500/20 blur-[120px]' />

      <div className='absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-500/20 blur-[120px]' />

      <div className='max-w-5xl mx-auto relative z-10'>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className='text-center mb-24'
        >

          <p className='uppercase tracking-[0.4em] text-sm text-cyan-400 mb-6'>
            Experience
          </p>

          <h2 className='text-5xl md:text-6xl font-black leading-tight'>

            Career
            <span className='block bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 text-transparent bg-clip-text'>
              Journey
            </span>

          </h2>

        </motion.div>

        {/* Timeline */}
        <div className='relative'>

          {/* Center Line */}
          <div className='absolute left-4 md:left-1/2 top-0 w-[2px] h-full bg-gradient-to-b from-purple-500 via-pink-500 to-cyan-500' />

          <div className='space-y-20'>

            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className={`relative flex flex-col md:flex-row items-start ${
                  index % 2 === 0
                    ? 'md:flex-row'
                    : 'md:flex-row-reverse'
                }`}
              >

                {/* Timeline Dot */}
                <div className='absolute left-[7px] md:left-1/2 md:-translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 shadow-[0_0_20px_rgba(168,85,247,0.8)] z-20' />

                {/* Card */}
                <div className='ml-16 md:ml-0 md:w-[45%]'>

                  <motion.div
                    whileHover={{ y: -10 }}
                    className='relative bg-white/5 border border-white/10 backdrop-blur-xl rounded-[30px] p-8 overflow-hidden'
                  >

                    {/* Hover Glow */}
                    <div
                      className={`absolute inset-0 opacity-0 hover:opacity-20 transition duration-500 bg-gradient-to-br ${exp.color}`}
                    />

                    <div className='relative z-10'>

                      <p className='text-cyan-400 uppercase tracking-[0.2em] text-sm mb-4'>
                        {exp.period}
                      </p>

                      <h3 className='text-3xl font-black mb-2'>
                        {exp.company}
                      </h3>

                      <h4 className='text-xl text-white/70 mb-6'>
                        {exp.role}
                      </h4>

                      <p className='text-white/60 leading-relaxed'>
                        {exp.desc}
                      </p>

                    </div>

                  </motion.div>

                </div>

              </motion.div>
            ))}

          </div>

        </div>

      </div>
    </section>
  )
}