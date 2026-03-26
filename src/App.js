import React from "react";
import StudentCard from "./StudentCard";

function App() {
  return (
    <div className="container d-flex flex-wrap">

      <StudentCard 
        name="Abbas" 
        course="React" 
        roll="101" 
      />

      <StudentCard 
        name="Moiz" 
        course="jQuery" 
        roll="102" 
      />

      <StudentCard 
        name="Ahmed" 
        course="JavaScript" 
        roll="103" 
      />

    </div>
  );
}

export default App;