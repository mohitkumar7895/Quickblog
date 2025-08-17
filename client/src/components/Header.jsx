import React from 'react';
import { assets } from '../assets/assets';

const Header = () => {
  return (
    <div className='mx-8 sm:mx-16 xl:mx-24 relative'>
      <div className='text-center mt-10 mb-6'>

        <div className='inline-flex items-center justify-center gap-2 px-6 py-1.5 mb-4 border border-primary/40 bg-primary/10 rounded-full text-sm'>
          <p>New: AI feature integrated</p>
          <img src={assets.star_icon} alt="star" className='w-3' />
        </div>

        <h1 className='text-3xl sm:text-6xl font-bold text-gray-700 leading-tight'>
          Your own <span className='text-primary'>blogging</span> <br /> platform.
        </h1>

        <p className='my-6 sm:my-8 max-w-2xl mx-auto text-sm sm:text-base text-gray-600'>
          Create, share, and monetize your content with ease. <br />
          Join our community of passionate writers today!
        </p>

        <form className='flex justify-between max-w-lg mx-auto border border-gray-300 bg-white rounded overflow-hidden shadow-sm'>
          <input
            type="text"
            placeholder='Search for blogs'
            required
            className='w-full px-4 py-2 outline-none text-sm'
          />
          <button
            type='submit'
            className='bg-primary text-white px-6 py-2 text-sm hover:bg-primary/90 transition-all'
          >
            Search
          </button>
        </form>

      </div>

      {/* Background Image */}
      <img
        src={assets.gradientBackground}
        alt=""
        className='absolute top-0 left-0 w-full h-full object-cover -z-10 opacity-20 pointer-events-none'
      />
    </div>
  );
};

export default Header;
