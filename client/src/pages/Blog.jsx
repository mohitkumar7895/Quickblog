import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { assets, blog_data, comments_data } from '../assets/assets';
import Navbar from '../components/Navbar';

const Blog = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [comments, setComments] = useState([]);
  const [form, setForm] = useState({ name: '', comment: '' });

  useEffect(() => {
    const blog = blog_data.find((item) => item._id === id);
    setData(blog);

    const blogComments = comments_data.filter(
      (comment) => comment.blog._id === id && comment.isApproved
    );
    setComments(blogComments);
  }, [id]);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const addComment = (e) => {
    e.preventDefault();
    if (!form.name || !form.comment) return;

    const newComment = {
      _id: Date.now().toString(),
      name: form.name,
      content: form.comment,
      createdAt: new Date().toISOString(),
    };

    setComments((prev) => [...prev, newComment]);
    setForm({ name: '', comment: '' });
  };

  return data ? (
    <div className="relative bg-white text-gray-800">
      {/* Background */}
      <img
        src={assets.gradientBackground}
        alt=""
        className="absolute -top-20 left-0 w-full h-96 object-cover opacity-40 -z-10"
      />

      <Navbar />

      {/* Blog Header */}
      <div className="max-w-4xl mx-auto px-4 pt-20 pb-8 text-center">
        <p className="text-sm text-gray-500 mb-2">
          Published on <span className="font-medium">{formatDate(data.createdAt)}</span>
        </p>
        <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">{data.title}</h1>
        <h2 className="text-lg md:text-xl text-gray-600 mb-3">{data.subTitle}</h2>
        <p className="text-sm text-gray-500">
          By <span className="font-semibold text-primary">Michael Brown</span>
        </p>
      </div>

      {/* Blog Image */}
      <div className="max-w-5xl mx-auto px-4 mb-10">
        <img
          src={data.image}
          alt={data.title}
          className="w-full h-auto rounded-xl shadow-md"
        />
      </div>

      {/* Blog Content */}
      <div className="max-w-4xl mx-auto px-4 pb-20 text-base leading-relaxed text-gray-700">
        <div
          className="prose prose-p:my-4 prose-img:rounded-md prose-headings:font-semibold max-w-none"
          dangerouslySetInnerHTML={{ __html: data.description }}
        />
      </div>

      {/* Comments */}
      <div className="max-w-3xl mx-auto px-4 pb-10">
        <h3 className="text-xl font-semibold mb-4">Comments</h3>
        {comments.length ? (
          <div className="space-y-4 mb-10">
            {comments.map((c) => (
              <div key={c._id} className="bg-gray-100 p-4 rounded-md">
                <p className="font-semibold text-sm text-gray-800">{c.name}</p>
                <p className="text-sm text-gray-600">{c.content}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500 mb-6">No comments yet. Be the first!</p>
        )}

        {/* Add Comment Form */}
        <p className="font-semibold mb-4">Add your comment</p>
        <form
          onSubmit={addComment}
          className="flex flex-col items-start gap-4 max-w-lg"
        >
          <input
            type="text"
            placeholder="Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded outline-none"
          />
          <textarea
            placeholder="Comment"
            required
            value={form.comment}
            onChange={(e) => setForm({ ...form, comment: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded outline-none h-32"
          />
          <button
            type="submit"
            className="bg-primary text-white px-6 py-2 rounded hover:bg-primary/80 transition"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  ) : (
    <div className="p-8 text-center text-gray-500">Loading...</div>
  );
};

export default Blog;
