import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { FaUser, FaClock, FaCalendarAlt, FaArrowLeft, FaFacebook, FaTwitter, FaWhatsapp, FaArrowRight } from 'react-icons/fa';
import { blogs } from '../data/blogs';

const BlogDetail = () => {
  const { slug } = useParams();
  const blog = blogs.find(b => b.slug === slug);
  if (!blog) return <Navigate to="/blogs" replace />;

  const related = blogs.filter(b => b.slug !== slug && b.category === blog.category).slice(0, 3);
  const fallbackRelated = blogs.filter(b => b.slug !== slug).slice(0, 3);
  const showRelated = related.length > 0 ? related : fallbackRelated;

  return (
    <>
      <Helmet>
        <title>{blog.title} | Daksh Cargo Blog</title>
        <meta name="description" content={blog.excerpt} />
        <meta property="og:title" content={blog.title} />
        <meta property="og:description" content={blog.excerpt} />
        <meta property="og:image" content={blog.image} />
        <link rel="canonical" href={`https://dakshcargo.in/blogs/${slug}`} />
      </Helmet>

      {/* Hero */}
      <div className="relative h-64 sm:h-96 overflow-hidden">
        <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <div className="max-w-4xl mx-auto">
            <span className="inline-block bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full mb-3">{blog.category}</span>
            <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight">{blog.title}</h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
          <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/blogs" className="hover:text-blue-600 transition-colors">Blog</Link>
          <span>/</span>
          <span className="text-gray-700 line-clamp-1">{blog.title}</span>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-8 pb-6 border-b border-gray-100">
          <span className="flex items-center gap-1.5"><FaUser className="text-blue-500 text-xs" />{blog.author}</span>
          <span className="flex items-center gap-1.5"><FaCalendarAlt className="text-orange-500 text-xs" />{blog.date}</span>
          <span className="flex items-center gap-1.5"><FaClock className="text-green-500 text-xs" />{blog.readTime}</span>
          <div className="ml-auto flex items-center gap-2">
            <span className="text-xs text-gray-400">Share:</span>
            <a href="#" aria-label="Share on Facebook" className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"><FaFacebook className="text-xs" /></a>
            <a href="#" aria-label="Share on Twitter" className="w-8 h-8 bg-sky-100 text-sky-600 rounded-full flex items-center justify-center hover:bg-sky-500 hover:text-white transition-colors"><FaTwitter className="text-xs" /></a>
            <a href="#" aria-label="Share on WhatsApp" className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center hover:bg-green-500 hover:text-white transition-colors"><FaWhatsapp className="text-xs" /></a>
          </div>
        </div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="prose prose-lg max-w-none text-gray-600 leading-relaxed"
        >
          <p className="text-lg font-medium text-gray-700 mb-6">{blog.excerpt}</p>

          {/* Dummy article content */}
          <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">Introduction</h2>
          <p>Moving can be one of life's most stressful events, but with the right preparation and a professional team by your side, it doesn't have to be. Whether you're relocating across the city or to another state, understanding the process helps you make informed decisions and avoid common pitfalls.</p>

          <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">Key Considerations</h2>
          <p>The first step in any successful move is planning well in advance. Start by creating a detailed inventory of all your belongings. This helps in two ways — it gives your moving company an accurate picture for quoting, and it helps you decide what to keep, sell, or donate.</p>

          <ul className="list-none space-y-3 my-6">
            {['Create a detailed inventory 4-6 weeks before your move', 'Research and book packers & movers at least 2 weeks in advance', 'Collect all important documents in a separate folder', 'Notify utilities, bank, and government offices about address change', 'Pack an essentials box for the first night at your new home'].map((tip, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">{i + 1}</span>
                <span className="text-gray-600">{tip}</span>
              </li>
            ))}
          </ul>

          <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">Expert Tips</h2>
          <p>Professional packers know techniques that protect even the most fragile items. Using proper packing materials like bubble wrap, foam peanuts, and corrugated boxes significantly reduces the risk of damage during transit.</p>
          <p className="mt-4">Always opt for transit insurance when moving valuable items. While professional movers take every precaution, insurance provides an additional safety net for your peace of mind.</p>

          <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-5 my-8">
            <p className="font-semibold text-blue-800 mb-1">💡 Pro Tip from Daksh Cargo</p>
            <p className="text-blue-700 text-sm">Label every box with its contents AND the room it belongs to. This simple step can save hours during unpacking.</p>
          </div>

          <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">Conclusion</h2>
          <p>With careful planning, the right professional help, and these expert tips, your next move can be a smooth, stress-free experience. Daksh Cargo Packers & Movers is always here to guide you through every step of your relocation journey.</p>
        </motion.div>

        {/* Tags */}
        <div className="mt-8 pt-6 border-t border-gray-100 flex flex-wrap gap-2">
          {blog.tags.map(tag => (
            <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full hover:bg-blue-100 hover:text-blue-600 transition-colors cursor-pointer">
              #{tag}
            </span>
          ))}
        </div>

        {/* Back button */}
        <Link to="/blogs"
          className="inline-flex items-center gap-2 mt-8 text-blue-600 hover:text-blue-700 font-semibold transition-colors">
          <FaArrowLeft className="text-xs" /> Back to All Articles
        </Link>

        {/* Related Articles */}
        {showRelated.length > 0 && (
          <div className="mt-16 pt-10 border-t border-gray-100">
            <h3 className="font-bold text-2xl text-[#0F172A] mb-6">Related Articles</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {showRelated.map((b, i) => (
                <motion.div key={b.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group bg-gray-50 rounded-2xl overflow-hidden hover:shadow-md transition-all hover:-translate-y-1 border border-gray-100">
                  <img src={b.image} alt={b.title} loading="lazy" className="w-full h-36 object-cover group-hover:scale-105 transition-transform" />
                  <div className="p-4">
                    <span className="text-xs text-blue-600 font-medium">{b.category}</span>
                    <h4 className="font-bold text-[#0F172A] text-sm mt-1 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">{b.title}</h4>
                    <Link to={`/blogs/${b.slug}`}
                      className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-orange-500 transition-colors">
                      Read More <FaArrowRight className="text-[10px]" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default BlogDetail;
