import React from "react";
import Greeting from "./Greeting";

function App() {
  const name = "Ayush Khalasi";

  return (
    <div>
      <Greeting name={name} />
    </div>
  );
}

export default App;