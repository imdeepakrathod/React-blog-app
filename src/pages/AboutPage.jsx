import React from 'react';
import Layout from '../components/layout/Layout';

const AboutPage = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 max-w-4xl py-8">
        <div className="prose dark:prose-invert max-w-none">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            About Our Blog
          </h1>
          <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
            Welcome to our blog platform, a space dedicated to sharing knowledge and insights about web development,
            programming, and technology trends.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">Our Mission</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
            Our mission is to provide high-quality, accessible content that helps developers of all skill levels
            improve their craft and stay up-to-date with the latest advancements in technology.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">What We Cover</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Our blog covers a wide range of topics including:
          </p>
          <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4 space-y-2">
            <li>Frontend development (React, JavaScript, CSS)</li>
            <li>Backend technologies (Node.js, APIs, databases)</li>
            <li>Web design principles and UX best practices</li>
            <li>Performance optimization and accessibility</li>
            <li>Industry trends and new technologies</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">Our Team</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
            Our team consists of passionate developers and writers who are committed to sharing their knowledge
            and experience with the community. Each contributor brings a unique perspective and expertise to the blog.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">Contact Us</h2>
          <p className="text-gray-700 dark:text-gray-300 mb-2">
            Have a question or suggestion? We'd love to hear from you! You can reach us at:
          </p>
          <div className="text-gray-700 dark:text-gray-300 space-y-1">
            <p>Email: contact@reactblog.example.com</p>
            <p>Twitter: @ReactBlogExample</p>
            <p>GitHub: github.com/reactblogexample</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AboutPage;