import React from "react";

const TestimonialCard = ({ quote, name, score, avatar }) => (
  <div className="bg-blue-50 p-8 rounded-lg shadow-md">
    <p className="text-gray-700 italic mb-4">"{quote}"</p>
    <div className="flex items-center">
      <img src={avatar} alt={name} className="w-12 h-12 rounded-full mr-4" />
      <div>
        <p className="font-bold text-blue-900">{name}</p>
        <p className="text-yellow-600">Achieved Band: {score}</p>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">
          Success Stories
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <TestimonialCard
            quote="The mock tests were incredibly accurate. I felt so prepared on the exam day and scored even higher than I expected!"
            name="Priya Sharma"
            score="8.5"
            avatar="https://i.pravatar.cc/150?img=1"
          />
          <TestimonialCard
            quote="The speaking practice sessions made all the difference. The AI feedback helped me correct my mistakes quickly."
            name="Rohan Mehta"
            score="8.0"
            avatar="https://i.pravatar.cc/150?img=2"
          />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
