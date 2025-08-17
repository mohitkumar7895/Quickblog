import React from 'react';
import { useNavigate } from 'react-router-dom';

const BlogCard = ({ blog }) => {
  const { title, description, category, image, _id } = blog;
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/blog/${_id}`)}
      className="bg-white rounded-2xl shadow-sm hover:shadow-md transition cursor-pointer w-full max-w-xs"
    >
      {/* Top image */}
      <img
        src={image}
        alt={title}
        className="w-full h-44 object-cover rounded-t-2xl"
      />

      {/* Card Content */}
      <div className="px-4 py-5">
        <span className="inline-block mb-2 px-3 py-1 text-xs font-medium text-violet-700 bg-violet-100 rounded-full">
          {category}
        </span>

        <h3 className="text-sm font-semibold text-gray-900 leading-snug mb-1 line-clamp-2">
          {title}
        </h3>

        <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
          {description}
        </p>
      </div>
    </div>
  );
};

export default BlogCard;
