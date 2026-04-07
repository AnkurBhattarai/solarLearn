import { useNavigate, useLocation } from "react-router-dom";
import ProfileMenu from "./ProfileMenu";
import "../styles/navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  // 🔥 helper function (slug matcher)
  const isActive = (path) => location.pathname === path;

  return (
    <header className="header">
      <h1 onClick={() => navigate("/")}>🌍 SolarLearn</h1>

      <nav id="navbar">
        <span
          className={isActive("/") ? "active" : ""}
          onClick={() => navigate("/")}
        >
          Home
        </span>

        <span
          className={isActive("/learning") ? "active" : ""}
          onClick={() => navigate("/learning")}
        >
          Courses
        </span>

        <span
          className={isActive("/assessment") ? "active" : ""}
          onClick={() => navigate("/assessment")}
        >
          Assessment
        </span>

        <span
          className={isActive("/feedback") ? "active" : ""}
          onClick={() => navigate("/feedback")}
        >
          Feedback
        </span>

        <span
          className={isActive("/contact") ? "active" : ""}
          onClick={() => navigate("/contact")}
        >
          Contact
        </span>

        <ProfileMenu />
      </nav>
    </header>
  );
}

export default Navbar;