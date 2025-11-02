'use client';

import React from 'react';
import PageHero from '@/components/PageHero';
import { use } from 'react';

// Blog data - in real app, fetch from API or CMS
const blogPosts: { [key: string]: { title: string; content: string; author: string; date: string; category: string } } = {
  'how-ai-is-transforming-modern-business-operations': {
    title: 'How AI is Transforming Modern Business Operations',
    content: 'Artificial intelligence is revolutionizing the way businesses operate...',
    author: 'John Doe',
    date: 'March 15, 2024',
    category: 'AI & Technology',
  },
  'best-practices-for-building-scalable-saas-products': {
    title: 'Best Practices for Building Scalable SaaS Products',
    content: 'Learn the essential strategies and architectures for creating scalable Software-as-a-Service platforms...',
    author: 'Jane Smith',
    date: 'March 10, 2024',
    category: 'SaaS Development',
  },
  'modern-web-development-from-concept-to-deployment': {
    title: 'Modern Web Development: From Concept to Deployment',
    content: 'Complete guide to modern web development practices using Next.js, React, and cutting-edge technologies...',
    author: 'Mike Johnson',
    date: 'March 5, 2024',
    category: 'Web Development',
  },
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function BlogDetailPage({ params }: PageProps) {
  const { slug } = use(params);
  const blog = blogPosts[slug] || {
    title: 'Blog Post Not Found',
    content: 'The blog post you are looking for does not exist.',
    author: 'Admin',
    date: new Date().toLocaleDateString(),
    category: 'General',
  };

  return (
    <>
      {/* Hero Section with Blog Name */}
      <PageHero 
        title={blog.title}
        description={blog.category}
        badge="Latest Blog"
        topic="frontend"
      />

      {/* Blog Content Section */}
      <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          {/* Blog Meta */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-gray-200">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                {blog.author.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{blog.author}</p>
                <p className="text-sm text-gray-500">{blog.date}</p>
              </div>
            </div>
            <div className="px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-sm font-semibold">
              {blog.category}
            </div>
          </div>

          {/* Blog Content */}
          <div className="prose prose-lg max-w-none">
            <div className="text-gray-700 leading-relaxed space-y-6 text-base sm:text-lg">
              <p>{blog.content}</p>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
                Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Key Takeaways</h2>
              <ul className="list-disc list-inside space-y-3 text-gray-700">
                <li>Understanding the fundamentals of modern technology</li>
                <li>Best practices for implementation</li>
                <li>Real-world applications and examples</li>
                <li>Future trends and predictions</li>
              </ul>
              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Conclusion</h2>
              <p>
                In conclusion, this technology represents a significant advancement in the field. 
                By following best practices and staying updated with the latest trends, developers can create 
                more efficient and scalable solutions.
              </p>
            </div>
          </div>

          {/* Share Buttons */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Share this article</h3>
            <div className="flex gap-4">
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Twitter
              </button>
              <button className="px-6 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors">
                LinkedIn
              </button>
              <button className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors">
                Copy Link
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

