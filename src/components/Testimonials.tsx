'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { StarIcon, ArrowRightIcon } from './ui/Icons';
import Button from './ui/Button';

export default function Testimonials() {
  const [currentPage, setCurrentPage] = useState(0);
  const testimonialsPerPage = 6;

  const testimonials = [
    {
      name: 'Sarah Johnson',
      position: 'CEO, TechInnovate Inc.',
      content: 'Pixalbotics transformed our business operations with their AI-powered solutions. The team\'s expertise and dedication to excellence is unmatched. Our productivity has increased by 300% since implementing their systems.',
      rating: 5,
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'Michael Chen',
      position: 'Founder, StartupHub',
      content: 'Working with Pixalbotics was a game-changer. Their SaaS platform is robust, scalable, and exactly what we needed. The team went above and beyond to ensure our success.',
      rating: 5,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      name: 'Emily Rodriguez',
      position: 'CTO, DigitalFlow Solutions',
      content: 'The modern web applications built by Pixalbotics exceeded our expectations. Their attention to detail, innovative approach, and commitment to quality is remarkable. Highly recommended!',
      rating: 5,
      gradient: 'from-indigo-500 to-blue-500',
    },
    {
      name: 'David Thompson',
      position: 'Director, CloudFirst Enterprise',
      content: 'Pixalbotics delivered a comprehensive CRM solution that streamlined our entire sales process. Their integration with Gohighlevel was seamless, and the results speak for themselves.',
      rating: 5,
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      name: 'Lisa Anderson',
      position: 'VP of Operations, E-Commerce Plus',
      content: 'Their e-commerce platform is exceptional. It handles high traffic volumes effortlessly and provides an outstanding user experience. Our sales have increased significantly since launch.',
      rating: 5,
      gradient: 'from-orange-500 to-red-500',
    },
    {
      name: 'James Wilson',
      position: 'Head of Product, MobileFirst App',
      content: 'The React Native app developed by Pixalbotics is flawless. It performs seamlessly on both iOS and Android platforms. Their technical expertise and professionalism are outstanding.',
      rating: 5,
      gradient: 'from-violet-500 to-purple-500',
    },
    {
      name: 'Robert Martinez',
      position: 'Chief Technology Officer, Innovation Labs',
      content: 'Pixalbotics helped us build a state-of-the-art AI analytics dashboard that revolutionized our data insights. Their technical prowess and innovative solutions are truly exceptional.',
      rating: 5,
      gradient: 'from-blue-500 to-indigo-500',
    },
    {
      name: 'Jennifer Lee',
      position: 'VP of Engineering, ScaleTech Solutions',
      content: 'The cloud infrastructure solution from Pixalbotics is world-class. Their microservices architecture and deployment pipelines have transformed our development workflow.',
      rating: 5,
      gradient: 'from-purple-500 to-indigo-500',
    },
    {
      name: 'Christopher Brown',
      position: 'Founder & CEO, NextGen Platforms',
      content: 'Working with Pixalbotics has been an absolute pleasure. Their Node.js applications are robust, performant, and built with best practices. They truly understand modern software development.',
      rating: 5,
      gradient: 'from-green-500 to-teal-500',
    },
    {
      name: 'Amanda Taylor',
      position: 'Director of Product, Digital Innovations',
      content: 'Pixalbotics created a beautiful, responsive website that perfectly represents our brand. The modern design and flawless user experience exceeded all our expectations.',
      rating: 5,
      gradient: 'from-pink-500 to-rose-500',
    },
    {
      name: 'Daniel White',
      position: 'CTO, Enterprise Solutions Group',
      content: 'The AI solutions provided by Pixalbotics have dramatically improved our operational efficiency. Their machine learning implementations are cutting-edge and deliver real business value.',
      rating: 5,
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      name: 'Nicole Garcia',
      position: 'Head of Digital, TechForward Corp',
      content: 'Pixalbotics delivered an exceptional full-stack solution that perfectly aligns with our business needs. Their team\'s professionalism, technical expertise, and commitment to excellence is remarkable.',
      rating: 5,
      gradient: 'from-orange-500 to-amber-500',
    },
    {
      name: 'Matthew Harris',
      position: 'VP of Product Development, CloudScale Inc.',
      content: 'The SaaS platform developed by Pixalbotics has transformed how we serve our customers. Their subscription management system and cloud infrastructure are flawless.',
      rating: 5,
      gradient: 'from-violet-500 to-purple-500',
    },
    {
      name: 'Sophia Williams',
      position: 'Chief Digital Officer, Modern Enterprises',
      content: 'Pixalbotics built our modern e-commerce platform with incredible attention to detail. The payment integration, inventory management, and customer analytics are all outstanding.',
      rating: 5,
      gradient: 'from-emerald-500 to-green-500',
    },
    {
      name: 'Kevin Davis',
      position: 'Founder, Startup Innovations',
      content: 'The React and Next.js applications from Pixalbotics are absolutely phenomenal. Their modern development practices, SEO optimization, and user experience are top-notch.',
      rating: 5,
      gradient: 'from-red-500 to-pink-500',
    },
    {
      name: 'Rachel Moore',
      position: 'Director of Technology, Innovation Hub',
      content: 'Pixalbotics helped us build a comprehensive automation system that has saved us countless hours. Their AI-powered solutions are intelligent, efficient, and deliver measurable results.',
      rating: 5,
      gradient: 'from-blue-500 to-cyan-500',
    },
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  // Calculate pagination
  const totalPages = Math.ceil(testimonials.length / testimonialsPerPage);
  const startIndex = currentPage * testimonialsPerPage;
  const endIndex = startIndex + testimonialsPerPage;
  const currentTestimonials = testimonials.slice(startIndex, endIndex);

  const handleNext = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const handlePrevious = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  return (
    <section className="w-full bg-gradient-to-b from-gray-50 via-white to-gray-50 py-16 sm:py-20 lg:py-24 border-b border-gray-200 relative overflow-hidden" ref={ref}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(59, 130, 246, 0.15) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <div className="inline-block px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-sm font-semibold mb-4 border border-blue-200">
            Testimonials
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            What Our Clients Say
          </h2>
          <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Trusted by leading companies worldwide — discover why businesses choose Pixalbotics for their technology needs
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-8 lg:mb-12"
          >
            {currentTestimonials.map((testimonial, index) => (
              <motion.div
                key={`${currentPage}-${index}`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -12, scale: 1.02 }}
                className="group relative"
              >
                {/* Glow Effect on Hover */}
                <motion.div
                  className={`absolute -inset-0.5 bg-gradient-to-r ${testimonial.gradient} rounded-3xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10`}
                />
                
                {/* Main Card */}
                <div className="relative bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 hover:border-transparent transition-all shadow-lg hover:shadow-2xl h-full flex flex-col backdrop-blur-sm">
                  {/* Quote Icon */}
                  <div className={`absolute top-6 right-6 w-12 h-12 bg-gradient-to-br ${testimonial.gradient} rounded-full flex items-center justify-center opacity-10 group-hover:opacity-20 transition-opacity`}>
                    <span className="text-2xl font-bold text-white">"</span>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 + i * 0.05 }}
                        whileHover={{ scale: 1.2 }}
                      >
                        <StarIcon className="text-yellow-400 w-5 h-5 fill-yellow-400" size={20} />
                      </motion.div>
                    ))}
                  </div>

                  {/* Testimonial Content */}
                  <p className="text-gray-700 mb-6 flex-grow text-sm sm:text-base leading-relaxed relative z-10">
                    "{testimonial.content}"
                  </p>

                  {/* Author Info */}
                  <div className="border-t border-gray-100 pt-4">
                    <div className="font-semibold text-gray-900 text-base sm:text-lg mb-1">
                      {testimonial.name}
                    </div>
                    <div className="text-gray-600 text-sm sm:text-base">
                      {testimonial.position}
                    </div>
                  </div>

                  {/* Decorative Corner Element */}
                  <div className={`absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-br ${testimonial.gradient} opacity-5 rounded-tl-full`}></div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Pagination Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center justify-center gap-4"
        >
          <Button
            size="md"
            variant="outline"
            onClick={handlePrevious}
            disabled={currentPage === 0 && totalPages === 1}
            className="disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <motion.span
              animate={{ x: [0, -3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="inline-flex items-center"
            >
              ←
            </motion.span>
            <span>Previous</span>
          </Button>

          {/* Page Indicators */}
          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentPage
                    ? 'bg-blue-600 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to page ${index + 1}`}
              />
            ))}
          </div>

          <div className="text-sm text-gray-600 font-medium">
            Page {currentPage + 1} of {totalPages}
          </div>

          <Button
            size="md"
            variant="outline"
            onClick={handleNext}
            disabled={currentPage === 0 && totalPages === 1}
            className="disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>Next</span>
            <motion.span
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="inline-flex items-center ml-1"
            >
              →
            </motion.span>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
