import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";
import { Link } from "react-router-dom";
function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const savedEmail = localStorage.getItem("userEmail");
    const savedPassword = localStorage.getItem("userPassword");

    if (
      formData.email === savedEmail &&
      formData.password === savedPassword
    ) {
      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("currentUser", formData.email);

      setMessage(true);

      setTimeout(() => {
        navigate("/");
      }, 1200);
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <main className="page-wrapper">
      <div className="login-container">
        <h1>SolarLearn</h1>
        <p className="subtitle">Login</p>

        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />

          <button type="submit">Login</button>
<Link to="/signup" className="redirect">
  Haven’t signed up? Sign up
</Link>        </form>

        {message && <p className="login-message">✅ Logged in!</p>}
      </div>
    </main>
  );
}

export default Login;