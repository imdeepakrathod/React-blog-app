// Blog Data with Unsplash images

export const blogPosts = [
  {
    id: 1,
    title: "Getting Started with React",
    excerpt: "Learn the basics of React and how to set up your first application.",
    content: `
      <p>React is a JavaScript library for building user interfaces. It's maintained by Facebook and a community of individual developers and companies. React can be used as a base in the development of single-page or mobile applications.</p>
      
      <p>Here's a simple example of React code:</p>
      <pre><code>
      import React from 'react';
      
      function HelloWorld() {
        return (
          <div>
            <h1>Hello, world!</h1>
          </div>
        );
      }
      
      export default HelloWorld;
      </code></pre>
      
      <p>React is all about components - reusable pieces of code that return what you want to render. Think of them as custom HTML elements.</p>
      
      <p>To get started with React, you'll need to have Node.js installed. Then you can create a new React application with Create React App:</p>
      <pre><code>
      npx create-react-app my-app
      cd my-app
      npm start
      </code></pre>
      
      <p>This will set up a new React application and start the development server at <a href="http://localhost:3000">http://localhost:3000</a>.</p>
    `,
    author: "Jane Doe",
    date: "2023-03-15",
    imageUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop",
    categories: ["Web Development", "JavaScript"],
    tags: ["React", "Frontend", "JavaScript", "Beginners"],
    featured: true
  },
  {
    id: 2,
    title: "Advanced CSS Techniques",
    excerpt: "Explore advanced CSS techniques to create modern and responsive designs.",
    content: `
      <p>CSS has come a long way from its humble beginnings. Modern CSS offers powerful capabilities that were once only possible with JavaScript.</p>
      
      <p>Let's look at some advanced CSS techniques:</p>
      
      <h2>CSS Grid</h2>
      <p>CSS Grid Layout is a two-dimensional layout system designed specifically for the web. Here's a basic example:</p>
      <pre><code>
      .grid-container {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        grid-gap: 20px;
      }
      </code></pre>
      
      <h2>CSS Variables</h2>
      <p>CSS Variables allow you to store and reuse values throughout your stylesheet:</p>
      <pre><code>
      :root {
        --primary-color: #007bff;
      }
      
      .button {
        background-color: var(--primary-color);
      }
      </code></pre>
      
      <h2>Flexbox</h2>
      <p>Flexbox is a one-dimensional layout method for laying out items in rows or columns:</p>
      <pre><code>
      .container {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      </code></pre>
      
      <p>By mastering these advanced CSS techniques, you can create more maintainable and responsive designs with less code.</p>
    `,
    author: "John Smith",
    date: "2023-04-22",
    imageUrl: "https://images.unsplash.com/photo-1523437113738-bbd3cc89fb19?w=800&auto=format&fit=crop",
    categories: ["Web Development", "CSS"],
    tags: ["CSS", "Frontend", "Design", "Responsive"],
    featured: true
  },
  {
    id: 3,
    title: "State Management in React",
    excerpt: "Learn different state management approaches in React applications.",
    content: `
      <p>State management is a crucial aspect of building React applications, especially as they grow in size and complexity.</p>
      
      <h2>Local State</h2>
      <p>For simple components, React's built-in useState hook is often sufficient:</p>
      <pre><code>
      import React, { useState } from 'react';
      
      function Counter() {
        const [count, setCount] = useState(0);
        
        return (
          <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
          </div>
        );
      }
      </code></pre>
      
      <h2>Context API</h2>
      <p>For sharing state between components without prop drilling, React's Context API is useful:</p>
      <pre><code>
      import React, { createContext, useContext, useState } from 'react';
      
      const CountContext = createContext();
      
      function CountProvider({ children }) {
        const [count, setCount] = useState(0);
        return (
          <CountContext.Provider value={{ count, setCount }}>
            {children}
          </CountContext.Provider>
        );
      }
      </code></pre>
      
      <h2>Redux</h2>
      <p>For more complex state management needs, Redux provides a predictable state container:</p>
      <pre><code>
      // actions.js
      export const increment = () => ({
        type: 'INCREMENT'
      });
      
      // reducer.js
      const initialState = { count: 0 };
      
      export function counterReducer(state = initialState, action) {
        switch (action.type) {
          case 'INCREMENT':
            return { ...state, count: state.count + 1 };
          default:
            return state;
        }
      }
      </code></pre>
      
      <p>Choosing the right state management approach depends on your application's needs and complexity.</p>
    `,
    author: "Alex Johnson",
    date: "2023-05-10",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop",
    categories: ["Web Development", "JavaScript"],
    tags: ["React", "State Management", "Redux", "Context API"],
    featured: false
  },
  {
    id: 4,
    title: "Building RESTful APIs with Node.js",
    excerpt: "A comprehensive guide to building RESTful APIs using Node.js and Express.",
    content: `
      <p>Node.js is an excellent choice for building RESTful APIs due to its non-blocking I/O model and JavaScript runtime.</p>
      
      <h2>Setting Up Express</h2>
      <p>Express is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications:</p>
      <pre><code>
      const express = require('express');
      const app = express();
      const port = 3000;
      
      app.use(express.json());
      
      app.listen(port, () => {
        console.log(\`Server running at http://localhost:\${port}/\`);
      });
      </code></pre>
      
      <h2>Creating Routes</h2>
      <p>Define routes for your API endpoints:</p>
      <pre><code>
      // GET all users
      app.get('/api/users', (req, res) => {
        // Logic to fetch users from database
        res.json(users);
      });
      
      // GET a specific user
      app.get('/api/users/:id', (req, res) => {
        const user = users.find(u => u.id === parseInt(req.params.id));
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);
      });
      
      // POST a new user
      app.post('/api/users', (req, res) => {
        // Logic to create a new user
        res.status(201).json(newUser);
      });
      </code></pre>
      
      <h2>Middleware</h2>
      <p>Express middleware functions can execute code, make changes to the request and response objects, end the request-response cycle, and call the next middleware in the stack:</p>
      <pre><code>
      // Authentication middleware
      function authenticate(req, res, next) {
        const token = req.header('x-auth-token');
        if (!token) return res.status(401).json({ message: 'Access denied. No token provided.' });
        
        try {
          // Verify token
          // If valid, set req.user and call next()
          next();
        } catch (ex) {
          res.status(400).json({ message: 'Invalid token.' });
        }
      }
      
      // Use middleware for protected routes
      app.get('/api/profile', authenticate, (req, res) => {
        // This route is protected
        res.json({ data: 'Protected data' });
      });
      </code></pre>
      
      <p>Following RESTful principles and proper error handling will help you build robust and maintainable APIs.</p>
    `,
    author: "Sarah Williams",
    date: "2023-06-18",
    imageUrl: "https://images.unsplash.com/photo-1617839143138-cf11c70b0c8a?w=800&auto=format&fit=crop",
    categories: ["Web Development", "Backend"],
    tags: ["Node.js", "Express", "API", "REST"],
    featured: false
  },
  {
    id: 5,
    title: "Introduction to JavaScript",
    excerpt: "Learn the basics of JavaScript and how it powers the modern web.",
    content: `
      <p>JavaScript is a versatile programming language that runs in browsers and on servers, making it essential for web development.</p>
      
      <h2>Getting Started</h2>
      <p>You can start using JavaScript right in your browser's console or by including it in an HTML file:</p>
      <pre><code>
      // Simple JavaScript example
      function greet(name) {
        return \`Hello, \${name}!\`;
      }
      
      console.log(greet("JavaScript"));
      </code></pre>
      
      <h2>Basic Concepts</h2>
      <p>JavaScript supports several fundamental concepts:</p>
      <pre><code>
      // Variables
      let name = "John";
      const age = 30;
      
      // Functions
      function add(a, b) {
        return a + b;
      }
      
      // Arrays
      const fruits = ["apple", "banana", "orange"];
      
      // Objects
      const person = {
        firstName: "John",
        lastName: "Doe",
        age: 30,
        getFullName: function() {
          return this.firstName + " " + this.lastName;
        }
      };
      </code></pre>
      
      <h2>Modern JavaScript Features</h2>
      <p>ES6+ introduced many features that make JavaScript more powerful:</p>
      <pre><code>
      // Arrow functions
      const multiply = (a, b) => a * b;
      
      // Destructuring
      const { firstName, lastName } = person;
      
      // Spread operator
      const newFruits = [...fruits, "grape"];
      
      // Template literals
      const message = \`Hello, \${firstName}! You are \${age} years old.\`;
      
      // Promises for async operations
      fetch('https://api.example.com/data')
        .then(response => response.json())
        .then(data => console.log(data))
        .catch(error => console.error(error));
      </code></pre>
      
      <p>JavaScript continues to evolve with new features added regularly, making it a powerful language for modern web development.</p>
    `,
    author: "Mike Brown",
    date: "2023-07-05",
    imageUrl: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&auto=format&fit=crop",
    categories: ["Web Development", "JavaScript"],
    tags: ["JavaScript", "Programming", "Web", "Basics"],
    featured: false
  },
  {
    id: 6,
    title: "Responsive Web Design Principles",
    excerpt: "Master the key principles of responsive web design for modern websites.",
    content: `
      <p>Responsive Web Design (RWD) is an approach to web design that makes web pages render well on a variety of devices and window or screen sizes.</p>
      
      <h2>Fluid Layouts</h2>
      <p>Use relative units instead of fixed pixel values:</p>
      <pre><code>
      .container {
        width: 100%;
        max-width: 1200px;
        margin: 0 auto;
      }
      
      .column {
        width: 50%;
        float: left;
      }
      </code></pre>
      
      <h2>Media Queries</h2>
      <p>Adapt your layout for different screen sizes:</p>
      <pre><code>
      /* Base styles for mobile */
      .column {
        width: 100%;
      }
      
      /* Tablet and larger */
      @media (min-width: 768px) {
        .column {
          width: 50%;
        }
      }
      
      /* Desktop and larger */
      @media (min-width: 1024px) {
        .column {
          width: 33.33%;
        }
      }
      </code></pre>
      
      <h2>Flexible Images</h2>
      <p>Make images scale with their container:</p>
      <pre><code>
      img {
        max-width: 100%;
        height: auto;
      }
      </code></pre>
      
      <h2>Mobile-First Approach</h2>
      <p>Start designing for mobile devices first, then progressively enhance for larger screens:</p>
      <pre><code>
      /* Mobile-first base styles */
      .navigation {
        display: flex;
        flex-direction: column;
      }
      
      /* Enhanced styles for larger screens */
      @media (min-width: 768px) {
        .navigation {
          flex-direction: row;
          justify-content: space-between;
        }
      }
      </code></pre>
      
      <h2>Responsive Typography</h2>
      <p>Use relative units for font sizes:</p>
      <pre><code>
      body {
        font-size: 16px;
      }
      
      h1 {
        font-size: 2em; /* 32px */
      }
      
      h2 {
        font-size: 1.5em; /* 24px */
      }
      
      @media (min-width: 768px) {
        body {
          font-size: 18px;
        }
      }
      </code></pre>
      
      <p>By following these responsive web design principles, you can create websites that provide an optimal viewing experience across a wide range of devices.</p>
    `,
    author: "Emily Chen",
    date: "2023-08-12",
    imageUrl: "https://images.unsplash.com/photo-1573075175660-08fd45ac27a1?w=800&auto=format&fit=crop",
    categories: ["Web Development", "Design"],
    tags: ["Responsive Design", "CSS", "Mobile", "Web Design"],
    featured: true
  }
];

// Get all unique categories
export const getAllCategories = () => {
  const categoriesSet = new Set();
  
  blogPosts.forEach(post => {
    post.categories.forEach(category => {
      categoriesSet.add(category);
    });
  });
  
  return Array.from(categoriesSet);
};

// Get all unique tags
export const getAllTags = () => {
  const tagsSet = new Set();
  
  blogPosts.forEach(post => {
    post.tags.forEach(tag => {
      tagsSet.add(tag);
    });
  });
  
  return Array.from(tagsSet);
};

// Get featured posts
export const getFeaturedPosts = () => {
  return blogPosts.filter(post => post.featured);
};

// Get recent posts
export const getRecentPosts = (count = 3) => {
  return [...blogPosts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, count);
};

// Get posts by category
export const getPostsByCategory = (category) => {
  return blogPosts.filter(post => post.categories.includes(category));
};

// Get posts by tag
export const getPostsByTag = (tag) => {
  return blogPosts.filter(post => post.tags.includes(tag));
};

// Search posts
export const searchPosts = (query) => {
  const lowerCaseQuery = query.toLowerCase();
  
  return blogPosts.filter(post => 
    post.title.toLowerCase().includes(lowerCaseQuery) ||
    post.content.toLowerCase().includes(lowerCaseQuery) ||
    post.excerpt.toLowerCase().includes(lowerCaseQuery) ||
    post.categories.some(category => category.toLowerCase().includes(lowerCaseQuery)) ||
    post.tags.some(tag => tag.toLowerCase().includes(lowerCaseQuery))
  );
}; 