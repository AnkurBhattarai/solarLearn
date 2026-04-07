import { useState, useEffect } from "react";
import "../styles/feedback.css";

function Feedback() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedbackText: "",
    rating: "",
  });

  const [feedbackList, setFeedbackList] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  // LOAD feedback from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("feedbackList")) || [];
    setFeedbackList(stored);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, feedbackText, rating } = formData;

    if (!name || !email || !feedbackText || !rating) {
      alert("Please fill all fields.");
      return;
    }

    const newFeedback = {
      name,
      email,
      feedbackText,
      rating,
    };

    const updatedList = [...feedbackList, newFeedback];

    // SAVE to localStorage
    localStorage.setItem("feedbackList", JSON.stringify(updatedList));

    // UPDATE UI
    setFeedbackList(updatedList);
    setSubmitted(true);

    // RESET FORM
    setFormData({
      name: "",
      email: "",
      feedbackText: "",
      rating: "",
    });
  };

  const clearFeedback = () => {
    localStorage.removeItem("feedbackList");
    setFeedbackList([]);
  };

  return (
    <main className="page-wrapper">
      <div className="feedback-container">
        <h1>Feedback</h1>
        <p className="subtitle">We value your feedback</p>

        <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />

          <label>Feedback</label>
          <textarea
            name="feedbackText"
            placeholder="Write your feedback here..."
            value={formData.feedbackText}
            onChange={handleChange}
          ></textarea>

          <label>Rating</label>
          <select
            name="rating"
            value={formData.rating}
            onChange={handleChange}
          >
            <option value="">Select rating</option>
            <option>⭐</option>
            <option>⭐⭐</option>
            <option>⭐⭐⭐</option>
            <option>⭐⭐⭐⭐</option>
            <option>⭐⭐⭐⭐⭐</option>
          </select>

          <button type="submit">Submit Feedback</button>
        </form>

        {submitted && (
          <p className="feedback-message">
            ✅ Thank you for your feedback!
          </p>
        )}

        <h3 style={{ marginTop: "30px" }}>User Feedback</h3>

        <div id="feedbackDisplay">
          {feedbackList.map((item, index) => (
            <div key={index} className="feedback-card">
              <h4>
                {item.name} ({item.rating})
              </h4>
              <p>{item.feedbackText}</p>
            </div>
          ))}
        </div>

        {feedbackList.length > 0 && (
          <button onClick={clearFeedback} style={{ marginTop: "10px" }}>
            Clear Feedback
          </button>
        )}
      </div>
    </main>
  );
}

export default Feedback;