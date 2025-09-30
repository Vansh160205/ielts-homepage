import React from "react";

const CTA = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-700 text-white text-center">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Ready to Boost Your IELTS Score?
        </h2>
        <p className="text-lg text-blue-200 mb-8">
          Join thousands of students who achieved their dream bands with us.
        </p>
        <a
          href="#"
          className="bg-yellow-400 text-blue-900 font-bold py-3 px-8 rounded-full hover:shadow-lg hover:scale-105 transition transform text-lg"
        >
          Enroll Now
        </a>
      </div>
    </section>
  );
};

export default CTA;
