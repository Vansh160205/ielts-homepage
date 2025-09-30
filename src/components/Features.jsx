import React from "react";
import { FaMicrophone, FaRegFileAlt, FaBrain } from "react-icons/fa";

const FeatureCard = ({ icon, title, description }) => (
  <div className="bg-white p-8 rounded-lg shadow-lg text-center transform hover:-translate-y-2 transition duration-300">
    <div className="text-yellow-500 text-5xl mb-4 inline-block">{icon}</div>
    <h3 className="text-2xl font-bold text-blue-900 mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const Features = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">
          Why Choose Us?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<FaMicrophone />}
            title="Live Speaking Practice"
            description="Practice with certified trainers and get instant feedback to improve your fluency and pronunciation."
          />
          <FeatureCard
            icon={<FaRegFileAlt />}
            title="Unlimited Mock Tests"
            description="Access a vast library of full-length mock tests that simulate the real IELTS exam environment."
          />
          <FeatureCard
            icon={<FaBrain />}
            title="AI Band Score"
            description="Our advanced AI analyzes your writing and speaking to provide an accurate estimated band score."
          />
        </div>
      </div>
    </section>
  );
};

export default Features;
