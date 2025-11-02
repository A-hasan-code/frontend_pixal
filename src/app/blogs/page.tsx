'use client';

import React from 'react';
import PageHero from '@/components/PageHero';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { images } from '@/images';
import Button from '@/components/ui/Button';
import { ArrowRightIcon, BookIcon, RocketIcon, SparklesIcon } from '@/components/ui/Icons';

export default function BlogsPage() {
  const blogs = [
    {
      id: 1,
      title: 'How AI is Transforming Modern Business Operations',
      excerpt: 'Discover how artificial intelligence is revolutionizing business processes, increasing efficiency, and driving innovation across industries.',
      author: 'Alex Johnson',
      date: 'March 15, 2024',
      readTime: '5 min read',
      image: images.robots.heroMain,
      category: 'AI & Technology',
      icon: SparklesIcon,
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      id: 2,
      title: 'Best Practices for Building Scalable SaaS Products',
      excerpt: 'Learn the essential strategies and architectures for creating scalable Software-as-a-Service platforms that grow with your business.',
      author: 'Sarah Chen',
      date: 'March 10, 2024',
      readTime: '7 min read',
      image: images.robots.solution1,
      category: 'SaaS Development',
      icon: RocketIcon,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      id: 3,
      title: 'Modern Web Development: From Concept to Deployment',
      excerpt: 'Complete guide to modern web development practices using Next.js, React, and cutting-edge technologies for optimal performance.',
      author: 'Michael Rodriguez',
      date: 'March 5, 2024',
      readTime: '6 min read',
      image: images.robots.solution2,
      category: 'Web Development',
      icon: BookIcon,
      gradient: 'from-indigo-500 to-blue-500',
    },
    {
      id: 4,
      title: 'Data Analytics Trends 2024',
      excerpt: 'Stay ahead with the latest trends in data analytics and business intelligence. Learn how to leverage data for competitive advantage.',
      author: 'Emily Watson',
      date: 'February 28, 2024',
      readTime: '8 min read',
      image: images.robots.solution3,
      category: 'Data Analytics',
      icon: SparklesIcon,
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      id: 5,
      title: 'Machine Learning Applications',
      excerpt: 'Understanding how machine learning is being applied across different industries to solve complex problems and drive innovation.',
      author: 'David Kim',
      date: 'February 20, 2024',
      readTime: '6 min read',
      image: images.robots.solution4,
      category: 'Machine Learning',
      icon: RocketIcon,
      gradient: 'from-orange-500 to-red-500',
    },
    {
      id: 6,
      title: 'Digital Transformation Guide',
      excerpt: 'A comprehensive guide to successfully navigating your digital transformation journey and leveraging technology for business growth.',
      author: 'Lisa Anderson',
      date: 'February 15, 2024',
      readTime: '10 min read',
      image: images.robots.empoweringTop,
      category: 'Digital Transformation',
      icon: BookIcon,
      gradient: 'from-violet-500 to-purple-500',
    },
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <>
      <PageHero
        title="Our Blog"
        description="Stay updated with the latest trends, insights, and best practices in AI, technology, and software development"
        badge="Latest Updates"
        topic="frontend"
      />
      <section className="w-full bg-gradient-to-b from-white via-gray-50 to-white py-16 sm:py-20 lg:py-24 relative overflow-hidden" ref={ref}>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(59, 130, 246, 0.15) 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {blogs.map((blog, index) => {
              const Icon = blog.icon;
              return (
                <motion.div
                  key={blog.id}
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
                      
                      <p className="text-gray-600 mb-4 flex-grow leading-relaxed text-sm sm:text-base">
                        {blog.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-4 text-xs sm:text-sm text-gray-500">
                          <span>{blog.author}</span>
                          <span>•</span>
                          <span>{blog.date}</span>
                        </div>
                        <span className="text-xs sm:text-sm text-gray-500">{blog.readTime}</span>
                      </div>
                      
                      <div className="pt-4">
                        <a href={`/blogs/${blog.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}`}>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="w-full group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:text-white group-hover:border-transparent transition-all"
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
        </div>
      </section>
    </>
  );
}
