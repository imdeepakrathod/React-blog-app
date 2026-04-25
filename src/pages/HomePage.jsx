import React, { useState, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import FeaturedPosts from '../components/blog/FeaturedPosts';
import BlogGrid from '../components/blog/BlogGrid';
import SearchBar from '../components/blog/SearchBar';
import { getRecentPosts, getAllCategories, getAllTags } from '../data/blogData';
import { Link } from 'react-router-dom';
import ContentPlaceholder from '../components/common/ContentPlaceholder';

const HomePage = () => {
  const [recentPosts, setRecentPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const loadData = async () => {
      try {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setRecentPosts(getRecentPosts(6));
        setCategories(getAllCategories());
        setTags(getAllTags());
        setIsLoading(false);
      } catch (error) {
        console.error('Error loading homepage data:', error);
        setIsLoading(false);
      }
    };
    
    loadData();
  }, []);
  
  return (
    <Layout>
      <div className="container mx-auto px-4 max-w-7xl">
        <section className="py-8">
          <FeaturedPosts />
        </section>

        <section className="py-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 items-start">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Recent Posts</h2>

              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {[1, 2, 3, 4, 5, 6].map((index) => (
                    <div className="bg-white dark:bg-[#252542] rounded-lg shadow-md overflow-hidden" key={index}>
                      <div className="h-48 bg-gray-200 dark:bg-gray-700 animate-pulse" />
                      <div className="p-4 space-y-3">
                        <ContentPlaceholder lines={1} type="title" />
                        <ContentPlaceholder lines={3} />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <BlogGrid posts={recentPosts} />
              )}
            </div>

            <aside className="space-y-6">
              <div className="bg-white dark:bg-[#252542] rounded-lg shadow-md p-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Search</h3>
                <SearchBar />
              </div>

              <div className="bg-white dark:bg-[#252542] rounded-lg shadow-md p-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Categories</h3>
                <div className="flex flex-wrap gap-2">
                  {isLoading ? (
                    <ContentPlaceholder lines={5} />
                  ) : (
                    categories.map((category, index) => (
                      <Link
                        key={index}
                        to={`/category/${encodeURIComponent(category)}`}
                        className="px-3 py-1 bg-gray-100 dark:bg-[#2d2d44] text-gray-700 dark:text-gray-300 rounded-full text-sm hover:bg-primary hover:text-white dark:hover:bg-primary transition-colors"
                      >
                        {category}
                      </Link>
                    ))
                  )}
                </div>
              </div>

              <div className="bg-white dark:bg-[#252542] rounded-lg shadow-md p-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {isLoading ? (
                    <ContentPlaceholder lines={8} />
                  ) : (
                    tags.map((tag, index) => (
                      <Link
                        key={index}
                        to={`/tag/${encodeURIComponent(tag)}`}
                        className="px-3 py-1 bg-gray-100 dark:bg-[#2d2d44] text-gray-700 dark:text-gray-300 rounded-full text-sm hover:bg-primary hover:text-white dark:hover:bg-primary transition-colors"
                      >
                        #{tag}
                      </Link>
                    ))
                  )}
                </div>
              </div>
            </aside>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default HomePage;