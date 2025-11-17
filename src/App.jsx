import "./App.css";

function App() {
  return (
    <div className="container">

      {/* HEADER */}
      <header className="header">
        <h1>Kenz</h1>
        <p>B.Tech Data Science Student | Tech Enthusiast</p>
      </header>

      {/* ABOUT */}
      <section className="section">
        <h2>About Me</h2>
        <p>
          Hello! My name is Kenz, and I am currently pursuing a B.Tech in Data Science.  
          I am passionate about exploring technology, analyzing data, and building useful digital solutions.  
          I enjoy learning new tools and applying them to real-world problems.  
          My goal is to grow into a skilled data professional and contribute to impactful projects.
        </p>
      </section>

      {/* HOBBIES */}
      <section className="section">
        <h2>Hobbies & Interests</h2>
        <ul>
          <li>
            <strong>Reading Tech Articles:</strong>  
            I enjoy staying updated with new technologies and AI advancements.
          </li>
          <li>
            <strong>Programming:</strong>  
            I love building small projects to improve my skills and creativity.
          </li>
          <li>
            <strong>Music:</strong>  
            Listening to music helps me stay focused and relaxed.
          </li>
        </ul>
      </section>

      {/* SKILLS */}
      <section className="section">
        <h2>Skills</h2>
        <ul>
          <li>Python</li>
          <li>Data Analysis</li>
          <li>Problem Solving</li>
        </ul>
      </section>

    </div>
  );
}

export default App;
