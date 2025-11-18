import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/global.css';

// Pages
import HomePage from './pages/HomePage';
import SinglePostPage from './pages/SinglePostPage';
import SearchPage from './pages/SearchPage';
import CategoryPage from './pages/CategoryPage';
import TagPage from './pages/TagPage';
import CategoriesPage from './pages/CategoriesPage';
import TagsPage from './pages/TagsPage';
import AboutPage from './pages/AboutPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/post/:id" element={<SinglePostPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/category/:category" element={<CategoryPage />} />
        <Route path="/tag/:tag" element={<TagPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/tags" element={<TagsPage />} />
        <Route path="/about" element={<AboutPage />} />
        {/* Fallback route - in a real app, you'd have a dedicated 404 page */}
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Router>
  );
}

export default App;