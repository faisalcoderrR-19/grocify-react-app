import React, { useState } from 'react';
import Heading from '../Heading/Heading';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for contacting us!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section className="max-w-[800px] mx-auto px-10 py-25">
      <Heading highlight="Contact" heading="Us" />
      <p className="text-zinc-600 mt-4 mb-10 text-center">
        Have questions or feedback? Fill out the form below and we’ll get back to you shortly!
      </p>

      <form onSubmit={handleSubmit} className="bg-zinc-100 p-10 rounded-xl shadow-md flex flex-col gap-6">
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your Name"
          className="p-3 rounded-lg border border-zinc-300 focus:outline-none focus:border-orange-500"
          required
        />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Your Email"
          className="p-3 rounded-lg border border-zinc-300 focus:outline-none focus:border-orange-500"
          required
        />
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Your Message"
          rows={5}
          className="p-3 rounded-lg border border-zinc-300 focus:outline-none focus:border-orange-500"
          required
        />
        <button
          type="submit"
          className="bg-gradient-to-b from-orange-400 to-orange-500 text-white py-3 px-6 rounded-lg hover:scale-105 transition-transform"
        >
          Send Message
        </button>
      </form>

      <div className="mt-10 text-center text-zinc-600">
        Or reach us at: <br />
        <span className="font-semibold">Email:</span> support@grocify.com <br />
        <span className="font-semibold">Phone:</span> (123) 456-7890
      </div>
    </section>
  );
};

export default ContactUs;




















