import React from 'react';
import { Link } from 'react-router-dom';
import { FacebookIcon, TwitterIcon, InstagramIcon, LinkedinIcon } from '../common/Icons';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>React Blog</h3>
            <p>A modern blog built with React and JavaScript, featuring the latest articles on web development, design, and programming.</p>
          </div>
          
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li className="footer-link">
                <Link to="/">Home</Link>
              </li>
              <li className="footer-link">
                <Link to="/categories">Categories</Link>
              </li>
              <li className="footer-link">
                <Link to="/tags">Tags</Link>
              </li>
              <li className="footer-link">
                <Link to="/about">About</Link>
              </li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Follow Us</h3>
            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ marginRight: '1rem' }}>
                <FacebookIcon />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ marginRight: '1rem' }}>
                <TwitterIcon />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ marginRight: '1rem' }}>
                <InstagramIcon />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <LinkedinIcon />
              </a>
            </div>
          </div>
        </div>
        
        <div className="text-center mt-2">
          <p>&copy; {currentYear} React Blog. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 