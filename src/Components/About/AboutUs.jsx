import React from 'react';
import Heading from '../Heading/Heading';
import AboutImage from '../../assets/about1.jpg'

const About = () => {
  return (
    <section className="max-w-[1200px] mx-auto px-10 py-20">
      <Heading highlight="About" heading="Us" />

      <div className="md:flex md:items-center md:gap-20 mt-10">
        {/* Left Image */}
        <div className="md:flex-1 mb-10 md:mb-0">
          <img src={AboutImage} alt="About Grocify" className="rounded-xl shadow-lg w-full" />
        </div>

        {/* Right Text */}
        <div className="md:flex-1">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-800 mb-4">
            Welcome to <span className="text-orange-500">Grocify</span>
          </h2>
          <p className="text-zinc-600 mb-4">
            At Grocify, we deliver fresh, high-quality groceries straight to your door. Our mission is to make healthy living convenient and affordable for everyone.
          </p>
          <p className="text-zinc-600 mb-4">
            We source our products from trusted local farms and suppliers, ensuring freshness and sustainability. From organic fruits & vegetables to dairy and seafood, we’ve got everything you need.
          </p>
          <p className="text-zinc-600">
            Customer satisfaction is our top priority, and we pride ourselves on fast delivery, quality products, and exceptional service.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;


























