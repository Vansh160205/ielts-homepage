import React from "react";

const StatCard = ({ number, label }) => (
  <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition transform hover:-translate-y-1">
    <h3 className="text-4xl font-extrabold text-blue-900 mb-2 animate-bounce">
      {number}+
    </h3>
    <p className="text-gray-600 font-medium">{label}</p>
  </div>
);

const Stats = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-50 to-yellow-50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatCard number="5000" label="Students Trained" />
          <StatCard number="95" label="Success Rate (%)" />
          <StatCard number="150" label="Certified Trainers" />
          <StatCard number="10" label="Years of Excellence" />
        </div>
      </div>
    </section>
  );
};

export default Stats;
