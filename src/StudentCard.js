import React from "react";

function StudentCard({ name, age, course }) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 w-64 text-center border border-gray-300">
      <h2 className="text-xl font-bold text-blue-600 mb-2">{name}</h2>
      <p className="text-gray-700 mb-1">Age: {age}</p>
      <p className="text-gray-500 italic">Course: {course}</p>
    </div>
  );
}

export default StudentCard;
