import React from "react";
import StudentCard from "./StudentCard";

function App() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="flex gap-6">
        <StudentCard name="Jhon Gerald" age={20} course="Computer Science" />
        <StudentCard
          name="Russel Ryan"
          age={21}
          course="Information Technology"
        />
        <StudentCard
          name="Raven Vincent"
          age={24}
          course="Software Engineering"
        />
      </div>
    </div>
  );
}

export default App;
