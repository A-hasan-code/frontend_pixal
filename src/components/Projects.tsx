'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { images } from '@/images';
import Button from './ui/Button';
import { ArrowRightIcon, RocketIcon, SparklesIcon, ZapIcon } from './ui/Icons';

export default function Projects() {
  const projects = [
    {
      title: 'AI-Powered SaaS Platform',
      description: 'Enterprise-grade SaaS solution with AI automation, advanced analytics, and seamless integrations for modern businesses.',
      image: images.robots.solution1,
      category: 'SaaS Product',
      technologies: ['Next.js', 'React', 'Node.js', 'AI/ML'],
      gradient: 'from-blue-500 to-cyan-500',
      icon: RocketIcon,
    },
    {
      title: 'Modern E-Commerce Platform',
      description: 'Full-featured e-commerce platform with advanced inventory management, payment processing, and customer analytics.',
      image: images.robots.solution2,
      category: 'E-Commerce',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      gradient: 'from-purple-500 to-pink-500',
      icon: SparklesIcon,
    },
    {
      title: 'Enterprise CRM Solution',
      description: 'Comprehensive CRM system with Gohighlevel integration, sales automation, and customer relationship management.',
      image: images.robots.solution3,
      category: 'CRM System',
      technologies: ['React', 'Next.js', 'PostgreSQL', 'API Integration'],
      gradient: 'from-indigo-500 to-blue-500',
      icon: ZapIcon,
    },
    {
      title: 'AI Analytics Dashboard',
      description: 'Intelligent analytics platform with real-time data visualization, predictive analytics, and automated reporting.',
      image: images.robots.solution4,
      category: 'AI Platform',
      technologies: ['Next.js', 'Python', 'TensorFlow', 'D3.js'],
      gradient: 'from-green-500 to-emerald-500',
      icon: SparklesIcon,
    },
    {
      title: 'React Native Mobile App',
      description: 'Cross-platform mobile application with modern UI/UX, real-time synchronization, and offline capabilities.',
      image: images.robots.unlockPotential,
      category: 'Mobile App',
      technologies: ['React Native', 'TypeScript', 'Firebase', 'Redux'],
      gradient: 'from-orange-500 to-red-500',
      icon: RocketIcon,
    },
    {
      title: 'Cloud Infrastructure Solution',
      description: 'Scalable cloud infrastructure with microservices architecture, containerization, and automated deployment pipelines.',
      image: images.robots.smartRetail,
      category: 'Cloud Platform',
      technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
      gradient: 'from-violet-500 to-purple-500',
      icon: ZapIcon,
    },
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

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
            Our Projects
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Showcasing Innovation
          </h2>
          <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explore our portfolio of cutting-edge solutions that drive business growth and technological excellence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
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
                  className={`absolute -inset-0.5 bg-gradient-to-r ${project.gradient} rounded-3xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10`}
                />
                
                {/* Main Card */}
                <div className="relative bg-white rounded-3xl overflow-hidden border border-gray-200 hover:border-transparent transition-all shadow-lg hover:shadow-2xl h-full flex flex-col backdrop-blur-sm">
                  {/* Image Container with 3D Rotation Effect */}
                  <div className="relative w-full h-64 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                    <motion.div
                      className="relative w-full h-full"
                      style={{ perspective: '1000px' }}
                    >
                      <motion.div
                        className="relative w-full h-full"
                        whileHover={{
                          rotateX: -15,
                          rotateY: 5,
                          scale: 1.1,
                        }}
                        transition={{
                          duration: 0.5,
                          type: 'spring',
                          stiffness: 300,
                        }}
                        style={{
                          transformStyle: 'preserve-3d',
                        }}
                      >
                        {/* Image with Inner Rotation */}
                        <motion.div
                          className="relative w-full h-full"
                          whileHover={{
                            y: -20,
                            rotateZ: -2,
                          }}
                          transition={{
                            duration: 0.4,
                          }}
                        >
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-contain p-6"
                            priority={index < 3}
                          />
                        </motion.div>
                      </motion.div>
                    </motion.div>

                    {/* Gradient Overlay */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                    />

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <div className={`px-3 py-1.5 bg-gradient-to-r ${project.gradient} rounded-full text-white text-xs font-semibold shadow-lg backdrop-blur-sm`}>
                        {project.category}
                      </div>
                    </div>

                    {/* Icon Overlay */}
                    <motion.div
                      className={`absolute top-4 right-4 w-10 h-10 bg-gradient-to-br ${project.gradient} rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                    >
                      <Icon className="text-white" size={20} />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed mb-4 flex-grow text-sm sm:text-base">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-md group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    {/* Button */}
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="w-full group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:text-white group-hover:border-transparent transition-all mt-auto"
                    >
                      <span>View Project</span>
                      <ArrowRightIcon className="ml-2" size={16} />
                    </Button>
                  </div>

                  {/* Decorative Corner Element */}
                  <div className={`absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-br ${project.gradient} opacity-5 rounded-tl-full`}></div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12 lg:mt-16"
        >
          <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg shadow-blue-500/30">
            <span>View All Projects</span>
            <ArrowRightIcon className="ml-2" size={20} />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
