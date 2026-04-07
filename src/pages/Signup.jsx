import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/signup.css";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    gender: "",
    email: "",
    password: "",
    confirmPassword: "",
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

    const { name, dob, gender, email, password, confirmPassword } = formData;

    // Regex patterns
    const nameRegex = /^[A-Za-z\s]{3,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;

    // Empty check
    if (!name || !dob || !gender || !email || !password || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    // Name validation
    if (!nameRegex.test(name)) {
      alert("Name must contain only letters and be at least 3 characters long");
      return;
    }

    // Email validation
    if (!emailRegex.test(email)) {
      alert("Enter a valid email address");
      return;
    }

    // Password validation
    if (!passwordRegex.test(password)) {
      alert(
        "Password must have at least 6 characters, including uppercase, lowercase, number, and special character"
      );
      return;
    }

    // Confirm password
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    // DOB validation (must not be future date)
    const today = new Date();
    const selectedDate = new Date(dob);

    if (selectedDate > today) {
      alert("Date of birth cannot be in the future");
      return;
    }

    // Store data
    localStorage.setItem("userName", name);
    localStorage.setItem("userDOB", dob);
    localStorage.setItem("userGender", gender);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);

    setMessage(true);

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };
  return (
    <main className="page-wrapper">
      <div className="signup-container">
        <h1>SolarLearn</h1>
        <p className="subtitle">Create your account</p>

        <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input name="name" value={formData.name} onChange={handleChange} />

          <label>Date of Birth</label>
          <input type="date" name="dob" value={formData.dob} onChange={handleChange} />

          <label>Gender</label>
          <select name="gender" value={formData.gender} onChange={handleChange}>
            <option value="">Select</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <label>Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} />

          <label>Password</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} />

          <label>Confirm Password</label>
          <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} />

          <button type="submit">Sign Up</button>
        </form>

        {message && <p className="signup-message">✅ Account created!</p>}
      </div>
    </main>
  );
}

export default Signup;