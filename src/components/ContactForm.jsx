import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaPaperPlane, FaUser, FaPhone, FaEnvelope, FaCommentDots } from 'react-icons/fa';

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();

  const onSubmit = async (data) => {
    await new Promise(r => setTimeout(r, 1500));
    console.log('Contact form:', data);
    setSubmitted(true);
  };

  if (submitted) return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="text-center py-12"
    >
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <FaCheckCircle className="text-green-500 text-4xl" />
      </div>
      <h3 className="text-xl font-bold text-[#0F172A] mb-2">Message Sent!</h3>
      <p className="text-gray-500 text-sm mb-6">We'll get back to you within 24 hours.</p>
      <button onClick={() => { setSubmitted(false); reset(); }}
        className="px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700">
        Send Another
      </button>
    </motion.div>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {/* Name */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
        <div className="relative">
          <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
          <input {...register('name', { required: 'Name is required' })}
            type="text" placeholder="Your name"
            className={`w-full pl-9 pr-3 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 bg-gray-50 ${errors.name ? 'border-red-400' : 'border-gray-200'}`} />
        </div>
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Phone */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone *</label>
          <div className="relative">
            <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
            <input {...register('phone', {
              required: 'Phone is required',
              pattern: { value: /^[6-9]\d{9}$/, message: 'Invalid number' }
            })} type="tel" placeholder="Mobile number"
              className={`w-full pl-9 pr-3 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 bg-gray-50 ${errors.phone ? 'border-red-400' : 'border-gray-200'}`} />
          </div>
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
        </div>
        {/* Email */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email *</label>
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
            <input {...register('email', {
              required: 'Email is required',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' }
            })} type="email" placeholder="your@email.com"
              className={`w-full pl-9 pr-3 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 bg-gray-50 ${errors.email ? 'border-red-400' : 'border-gray-200'}`} />
          </div>
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>
      </div>

      {/* Subject */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Subject</label>
        <select {...register('subject')}
          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 bg-gray-50">
          <option value="">Select a subject</option>
          <option>General Inquiry</option>
          <option>Get a Quote</option>
          <option>Track My Shipment</option>
          <option>Complaint / Feedback</option>
          <option>Partnership</option>
          <option>Other</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message *</label>
        <div className="relative">
          <FaCommentDots className="absolute left-3 top-3 text-gray-400 text-sm" />
          <textarea {...register('message', { required: 'Message is required', minLength: { value: 10, message: 'Min 10 characters' } })}
            rows={4} placeholder="Type your message here..."
            className={`w-full pl-9 pr-3 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 bg-gray-50 resize-none ${errors.message ? 'border-red-400' : 'border-gray-200'}`} />
        </div>
        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl font-semibold transition-all hover:scale-[1.02] disabled:opacity-70">
        {isSubmitting ? (
          <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Sending...</>
        ) : (
          <><FaPaperPlane /> Send Message</>
        )}
      </button>
    </form>
  );
};

export default ContactForm;
