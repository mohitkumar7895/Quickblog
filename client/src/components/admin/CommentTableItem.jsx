import React from 'react';
import { assets } from '../../assets/assets';

const CommentTableItem = ({ comment}) => {
  const { blog, createdAt, _id } = comment;
  const BlogDate = new Date(createdAt);

  return (
    <tr className='order-y border-gray-300'>
      <td className='px-6 py-4'>
        <p className='font-medium text-gray-700'>Blog:</p> {blog.title}
        <br />
        <p className='font-medium text-gray-700'>Name:</p> {comment.name}
        <br />
        <p className='font-medium text-gray-700'>Comment:</p> {comment.content}
      </td>

      <td className='px-6 py-4 max-sm:hidden'>
        {BlogDate.toLocaleDateString()}
      </td>

      <td className='px-6 py-4 flex items-center gap-3'>
        {!comment.isApproved ? (
          <img
            src={assets.tick_icon}
            alt="approve"
            className='w-5 hover:scale-110 transition-all cursor-pointer'
          />
        ) : (
          <p className='text-xs border border-green-600 bg-green-100 text-green-600 rounded-full px-3 py-1'>
            Approved
          </p>
        )}
        <img
          src={assets.bin_icon}
          alt="delete"
          className='w-5 hover:scale-110 transition-all cursor-pointer'
        />
      </td>
    </tr>
  );
};

export default CommentTableItem;
