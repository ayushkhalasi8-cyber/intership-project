import "./App.css";

function Card({ title, description }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p>{description}</p>
      <button>Learn More</button>
    </div>
  );
}

function App() {
  const description =
    "This field focuses on modern technologies, software development, data management, and digital innovation that help organizations solve real-world problems.";

  return (
    <div className="container">
      <Card title="Information Technology" description={description} />
      <Card title="Computer Science" description={description} />
      <Card title="Data Science" description={description} />
    </div>
  );
}

export default App;