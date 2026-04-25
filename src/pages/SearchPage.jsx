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
      <div className="container mx-auto px-4 max-w-7xl py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Search Results</h1>
        
        <div className="max-w-2xl mb-8">
          <SearchBar placeholder="Refine your search..." className="mb-3" />
          
          {query && (
            <p className="text-gray-600 dark:text-gray-400">
              Showing results for: <span className="font-semibold text-gray-900 dark:text-white">{query}</span>
            </p>
          )}
        </div>
        
        {results.length > 0 ? (
          <BlogGrid posts={results} />
        ) : (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No results found</h3>
            <p className="text-gray-600 dark:text-gray-400">Try a different search term or check your spelling.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default SearchPage; 