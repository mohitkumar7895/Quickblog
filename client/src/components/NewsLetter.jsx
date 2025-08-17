import React from 'react';

const NewsLetter = () => {
  return (
    <div className='flex flex-col items-center justify-center text-center space-y-2 my-32 px-4'>
      <h1 className='md:text-4xl text-2xl font-semibold'>Never Miss a Blog!</h1>
      <p className='md:text-lg text-gray-500/70 pb-8'>
        Subscribe to get the latest blog, new tech, and exclusive news.
      </p>
      <form className='flex items-center max-w-2xl w-full md:h-13 h-12'>
        <input
          className='border border-gray-300 rounded-l-md h-full outline-none w-full px-4 text-gray-600'
          type='email'
          placeholder='Enter your email'
          required
        />
        <button
          type='submit'
          className='md:px-12 px-6 h-full text-white bg-primary hover:bg-primary/90 transition-all cursor-pointer rounded-r-md'
        >
          Subscribe
        </button>
      </form>
    </div>
  );
};

export default NewsLetter;
