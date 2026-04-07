import { useNavigate } from "react-router-dom";
import "../styles/home.css"; // adjust path if needed

function Home() {
  const navigate = useNavigate();

  // check login (converted from your JS)
  const checkLogin = () => {
    if (localStorage.getItem("loggedIn") !== "true") {
      alert("Please login first.");
      navigate("/login");
      return false;
    }
    return true;
  };

  const handleStartLearning = () => {
    if (!checkLogin()) return;
    navigate("/learning");
  };

  const handleAssessment = () => {
    if (!checkLogin()) return;
    navigate("/assessment");
  };

  return (
    <div className="container">
      {/* WORD OF THE DAY */}
      <div className="marquee">
        <marquee>
          🌞 Word of the Day: <b>Eclipse</b> – When one celestial body moves into
          the shadow of another.
        </marquee>
      </div>

      {/* WELCOME SECTION */}
      <section className="container1">
        <h2>Welcome to SolarLearn</h2>
        <p>
          SolarLearn is an educational web-based learning platform developed to
          help students understand fundamental concepts of astronomy, with a
          special focus on the <b>Solar System and Eclipse</b>. The platform aims
          to make learning more engaging by combining simple explanations with
          visual elements such as diagrams, images, and interactive content.
        </p>
      </section>

      {/* INTRODUCTION */}
      <section className="introduction">
        <h2 id="intro_h2">Why learn about Solar System?</h2>

        <div className="intro_div">
          <p>
            The Solar System is a collection of celestial bodies consisting of
            the Sun, eight planets, their moons, asteroids, comets, and other
            objects that revolve around the Sun due to gravitational force.
            Studying the Solar System helps us understand how planets are formed
            and how Earth exists within the universe.
          </p>

          <img src="/dwarfplanets.png" alt="Solar System" />
        </div>

        <div className="btn-container">
          <button className="start-btn" onClick={handleStartLearning}>
            🚀 Start Learning
          </button>
        </div>

        {/* OPTIONAL: direct assessment button */}
        <div className="btn-container">
          <button className="start-btn" onClick={handleAssessment}>
            📝 Take Assessment
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        Copyright © 2025 SolarLearn | All rights reserved!
      </footer>
    </div>
  );
}

export default Home;