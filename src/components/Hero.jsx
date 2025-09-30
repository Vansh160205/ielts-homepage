import React from "react";

const Hero = () => {
  return (
    <section className="bg-blue-50">
      <div className="container mx-auto px-6 py-20 flex flex-col md:flex-row items-center">
        {/* Text Section */}
        <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
          <h1 className="text-4xl md:text-6xl font-bold text-blue-900 leading-tight mb-4">
            Ace Your IELTS Test with Confidence
          </h1>
          <p className="text-lg text-gray-700 mb-8">
            Personalized coaching, AI-powered feedback, and unlimited mock tests
            to help you achieve your dream band score.
          </p>
          <a
            href="#"
            className="bg-yellow-400 text-blue-900 font-bold py-3 px-8 rounded-full hover:bg-yellow-500 transition duration-300 text-lg"
          >
            Start Your Free Trial
          </a>
        </div>

        {/* Image Section */}
        <div className="md:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1200&q=80"
            alt="Students preparing for IELTS"
            className="rounded-lg shadow-2xl w-full h-80 object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
