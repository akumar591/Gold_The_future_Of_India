import React from 'react'
import Features from '../components/Features'
import Testimonials from '../components/Testimonials'

const About = () => {
  return (
    <div className='mt-10'>
        {/* ABOUT SECTION */}
      <section className="py-20 bg-white text-center px-6">
        <h2 className="text-3xl md:text-4xl font-bold">About GOLD</h2>
        <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
          A revolutionary platform designed to identify, mentor and uplift athletic talent
          from every corner of India. We bridge the gap between athletes and the
          opportunities they truly deserve.
        </p>

        <div className="flex justify-center gap-12 mt-10 flex-wrap">
          <div className="text-center">
            <h3 className="text-4xl font-extrabold text-yellow-500">10K+</h3>
            <p className="text-gray-600">Athletes</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-extrabold text-yellow-500">500+</h3>
            <p className="text-gray-600">Coaches</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-extrabold text-yellow-500">200+</h3>
            <p className="text-gray-600">Trials Conducted</p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <Features/>

      {/* Testimonials */}
      <Testimonials/>

      {/* CTA SECTION */}
      <section className="py-20 bg-black text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-yellow-400">
          Let’s Build Champions Together
        </h2>
        <p className="text-gray-300 mt-3">
          Be a part of India’s sports revolution.
        </p>
        <button className="mt-6 bg-yellow-400 text-black px-10 py-4 rounded-lg font-semibold hover:bg-yellow-300 transition">
          Join GOLD
        </button>
      </section>
    
    </div>
  )
}

export default About
