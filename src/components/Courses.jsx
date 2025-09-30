import React from "react";

const CourseCard = ({ title, desc, img }) => (
  <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 hover:shadow-2xl transition duration-300">
    <img src={img} alt={title} className="h-48 w-full object-cover" />
    <div className="p-6">
      <h3 className="text-xl font-bold text-blue-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm mb-4">{desc}</p>
      <a
        href="#"
        className="inline-block bg-blue-800 text-white px-4 py-2 rounded-full hover:bg-blue-900 transition"
      >
        Learn More
      </a>
    </div>
  </div>
);

const Courses = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">
          Our Popular Courses
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <CourseCard
            title="IELTS Speaking Mastery"
            desc="Daily live speaking sessions with certified trainers to boost fluency."
            img="https://images.unsplash.com/photo-1596495577886-d920f1fb7238?auto=format&fit=crop&w=800&q=80"
          />
          <CourseCard
            title="IELTS Writing Booster"
            desc="Detailed writing corrections and personalized AI-powered feedback."
            img="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
          />
          <CourseCard
            title="Full IELTS Preparation"
            desc="Comprehensive coaching covering Listening, Reading, Writing & Speaking."
            img="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80"
          />
        </div>
      </div>
    </section>
  );
};

export default Courses;
