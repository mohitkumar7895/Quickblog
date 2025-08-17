import React, { useState } from 'react';
import { blog_data, blogCategories } from '../assets/assets';
import BlogCard from './BlogCard';
import { useAppContext } from '../context/AppContext'; // ✅ Get dynamic blogs

const BlogList = () => {
  const [menu, setMenu] = useState('All');
  const { blogs } = useAppContext(); // ✅ Dynamic blogs from backend

  // ✅ Merge static and dynamic blog data
  const allBlogs = [...blog_data, ...blogs];

  return (
    <div className='mt-8'>
      {/* Category Buttons */}
      <div className='flex justify-center gap-3 sm:gap-6 flex-wrap px-4'>
        {blogCategories.map((item) => (
          <div key={item}>
            <button
              onClick={() => setMenu(item)}
              className={`px-4 py-2 rounded-full text-sm transition ${
                menu === item
                  ? 'bg-primary text-white'
                  : 'bg-primary/10 text-primary hover:bg-primary/20'
              }`}
            >
              {item}
            </button>
          </div>
        ))}
      </div>
      

      {/* Blog Cards Grid */}
      <div className='mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 px-6 sm:px-10 xl:px-20'>
        {allBlogs
          .filter((blog) => menu === 'All' || blog.category === menu)
          .map((blog) => (
            <BlogCard key={blog._id || blog.title} blog={blog} />
          ))}
      </div>
    </div>
  );
};

export default BlogList;
