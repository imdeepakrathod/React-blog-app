import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import BlogGrid from '../components/blog/BlogGrid';
import SearchBar from '../components/blog/SearchBar';
import { searchPosts } from '../data/blogData';

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState([]);
  
  useEffect(() => {
    if (query) {
      const searchResults = searchPosts(query);
      setResults(searchResults);
    } else {
      setResults([]);
    }
  }, [query]);
  
  // Scroll to top on search change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [query]);
  
  return (
    <Layout>
      <div className="container section">
        <h1 className="mb-2">Search Results</h1>
        
        <div className="search-container mb-2">
          <SearchBar placeholder="Refine your search..." className="mb-1" />
          
          {query && (
            <p>Showing results for: <strong>{query}</strong></p>
          )}
        </div>
        
        {results.length > 0 ? (
          <BlogGrid posts={results} />
        ) : (
          <div className="text-center p-2">
            <h3>No results found</h3>
            <p>Try a different search term or check your spelling.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default SearchPage; 