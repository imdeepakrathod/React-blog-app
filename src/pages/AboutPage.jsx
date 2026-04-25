import React from 'react';
import Layout from '../components/layout/Layout';

const AboutPage = () => {
  return (
    <Layout>
      <div className="container">
        <div className="post-content">
          <h1>About Our Blog</h1>
          <p>
            Welcome to our blog platform, a space dedicated to sharing knowledge and insights about web development,
            programming, and technology trends.
          </p>
          
          <h2>Our Mission</h2>
          <p>
            Our mission is to provide high-quality, accessible content that helps developers of all skill levels
            improve their craft and stay up-to-date with the latest advancements in technology.
          </p>
          
          <h2>What We Cover</h2>
          <p>
            Our blog covers a wide range of topics including:
          </p>
          <ul>
            <li>Frontend development (React, JavaScript, CSS)</li>
            <li>Backend technologies (Node.js, APIs, databases)</li>
            <li>Web design principles and UX best practices</li>
            <li>Performance optimization and accessibility</li>
            <li>Industry trends and new technologies</li>
          </ul>
          
          <h2>Our Team</h2>
          <p>
            Our team consists of passionate developers and writers who are committed to sharing their knowledge
            and experience with the community. Each contributor brings a unique perspective and expertise to the blog.
          </p>
          
          <h2>Contact Us</h2>
          <p>
            Have a question or suggestion? We'd love to hear from you! You can reach us at:
          </p>
          <p>Email: contact@reactblog.example.com</p>
          <p>Twitter: @ReactBlogExample</p>
          <p>GitHub: github.com/reactblogexample</p>
        </div>
      </div>
    </Layout>
  );
};

export default AboutPage; 