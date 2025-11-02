'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { images } from '@/images';
import Button from './ui/Button';
import { ArrowRightIcon, BookIcon, RocketIcon, SparklesIcon } from './ui/Icons';

export default function BlogSection() {
  const blogs = [
    {
      title: 'How AI is Transforming Modern Business Operations',
      excerpt: 'Discover how artificial intelligence is revolutionizing business processes, increasing efficiency, and driving innovation across industries.',
      date: 'March 15, 2024',
      image: images.robots.heroMain,
      category: 'AI & Technology',
      icon: SparklesIcon,
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Best Practices for Building Scalable SaaS Products',
      excerpt: 'Learn the essential strategies and architectures for creating scalable Software-as-a-Service platforms that grow with your business.',
      date: 'March 10, 2024',
      image: images.robots.solution1,
      category: 'SaaS Development',
      icon: RocketIcon,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Modern Web Development: From Concept to Deployment',
      excerpt: 'Complete guide to modern web development practices using Next.js, React, and cutting-edge technologies for optimal performance.',
      date: 'March 5, 2024',
      image: images.robots.solution2,
      category: 'Web Development',
      icon: BookIcon,
      gradient: 'from-indigo-500 to-blue-500',
    },
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="w-full bg-gradient-to-b from-white via-gray-50 to-white py-16 sm:py-20 lg:py-24 border-b border-gray-200 relative overflow-hidden" ref={ref}>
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
            Latest Blog
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Insights & Latest Updates
          </h2>
          <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Stay updated with the latest trends, insights, and best practices in AI, technology, and software development
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {blogs.map((blog, index) => {
            const Icon = blog.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -12, scale: 1.02 }}
                className="group relative"
              >
                {/* Glow Effect on Hover */}
                <motion.div
                  className={`absolute -inset-0.5 bg-gradient-to-r ${blog.gradient} rounded-3xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10`}
                />
                
                {/* Main Card */}
                <div className="relative bg-white rounded-3xl overflow-hidden border border-gray-200 hover:border-transparent transition-all shadow-lg hover:shadow-2xl h-full flex flex-col backdrop-blur-sm">
                  {/* Image Container */}
                  <div className="relative w-full h-56 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                    <motion.div
                      className="relative w-full h-full"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Image
                        src={blog.image}
                        alt={blog.title}
                        fill
                        className="object-contain p-6 group-hover:scale-110 transition-transform duration-500"
                        priority={index === 0}
                      />
                    </motion.div>

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <div className={`px-3 py-1.5 bg-gradient-to-r ${blog.gradient} rounded-full text-white text-xs font-semibold shadow-lg backdrop-blur-sm flex items-center gap-2`}>
                        <Icon className="text-white" size={14} />
                        {blog.category}
                      </div>
                    </div>

                    {/* Gradient Overlay */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-t ${blog.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors">
                      {blog.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 flex-1 leading-relaxed text-sm sm:text-base">
                      {blog.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <span className="text-sm text-gray-500 font-medium">{blog.date}</span>
                      <a href={`/blogs/${blog.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '').replace(/:/g, '')}`}>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:text-white group-hover:border-transparent transition-all"
                        >
                          <span>Read More</span>
                          <ArrowRightIcon className="ml-1" size={16} />
                        </Button>
                      </a>
                    </div>
                  </div>

                  {/* Decorative Corner Element */}
                  <div className={`absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-br ${blog.gradient} opacity-5 rounded-tl-full`}></div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12 lg:mt-16"
        >
          <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg shadow-blue-500/30">
            <span>View All Blog Posts</span>
            <ArrowRightIcon className="ml-2" size={20} />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
