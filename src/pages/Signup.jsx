import React, { Component } from "react";
import "../styles/signup.css";

class Signup extends Component {
  constructor(props) {
    super(props);

    this.state = {
      formData: {
        name: "",
        dob: "",
        gender: "",
        email: "",
        password: "",
        confirmPassword: "",
      },
      message: false,
    };
  }

  handleChange = (e) => {
    this.setState({
      formData: {
        ...this.state.formData,
        [e.target.name]: e.target.value,
      },
    });
  };

  handleSubmit = (e) => {
    e.preventDefault();

    const { name, dob, gender, email, password, confirmPassword } =
      this.state.formData;

    // Regex patterns
    const nameRegex = /^[A-Za-z\s]{3,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;

    if (!name || !dob || !gender || !email || !password || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (!nameRegex.test(name)) {
      alert("Name must be valid");
      return;
    }

    if (!emailRegex.test(email)) {
      alert("Invalid email");
      return;
    }

    if (!passwordRegex.test(password)) {
      alert("Weak password");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const today = new Date();
    const selectedDate = new Date(dob);

    if (selectedDate > today) {
      alert("DOB cannot be in future");
      return;
    }

    // Store data
    localStorage.setItem("userName", name);
    localStorage.setItem("userDOB", dob);
    localStorage.setItem("userGender", gender);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);

    this.setState({ message: true });

    setTimeout(() => {
      window.location.href = "/login"; // 👈 navigation workaround
    }, 1500);
  };

  render() {
    const { formData, message } = this.state;

    return (
      <main className="page-wrapper">
        <div className="signup-container">
          <h1>SolarLearn</h1>
          <p className="subtitle">Create your account</p>

          <form onSubmit={this.handleSubmit}>
            <label>Name</label>
            <input name="name" value={formData.name} onChange={this.handleChange} />

            <label>Date of Birth</label>
            <input type="date" name="dob" value={formData.dob} onChange={this.handleChange} />

            <label>Gender</label>
            <select name="gender" value={formData.gender} onChange={this.handleChange}>
              <option value="">Select</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>

            <label>Email</label>
            <input type="email" name="email" value={formData.email} onChange={this.handleChange} />

            <label>Password</label>
            <input type="password" name="password" value={formData.password} onChange={this.handleChange} />

            <label>Confirm Password</label>
            <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={this.handleChange} />

            <button type="submit">Sign Up</button>
          </form>

          {message && <p className="signup-message">✅ Account created!</p>}
        </div>
      </main>
    );
  }
}

export default Signup;