function Home() {
  return (
    <div className="container">

      <div className="hero">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
          alt="nature"
        />
      </div>

      <div className="about-section">
        <div className="about-box">
          <h2>About Us</h2>
        </div>

        <div className="about-content">
          <p>
            We are passionate about nature and creating beautiful
            experiences through web technologies.
          </p>

          <p>
            This website is built using React Components and React Router DOM.
          </p>
        </div>
      </div>

    </div>
  );
}

export default Home;