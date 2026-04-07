import { useState } from "react";
import "../styles/contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, message } = formData;

    if (!name || !email || !message) {
      alert("Please fill all the fields.");
      return;
    }

    alert("Message sent successfully! We will contact you soon.");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <main className="page-wrapper">
      <div className="contact-layout">
        
        {/* LEFT SIDE */}
        <section className="info-section">
          <div className="info-box">
            <h3>📧 Email</h3>
            <p>solar.learn@gmail.com</p>
            <p>support@solarlearn.edu</p>
          </div>

          <div className="info-box">
            <h3>📞 Phone</h3>
            <p>+91 80 6724 5809</p>
            <p>+91 80 4587 1934</p>
          </div>

          <div className="info-box location-box">
            <h3>📍 Address</h3>
            <p>Gandhinagar, Street-05</p>
            <p>Bengaluru, Karnataka, India</p>

            <div className="map-preview">
              <iframe
                src="https://maps.google.com/maps?q=Gandhinagar%20Bengaluru&t=&z=13&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                title="map"
              ></iframe>
            </div>
          </div>
        </section>

        {/* RIGHT SIDE */}
        <section className="contact-form-box">
          <h2>Get in Touch</h2>
          <p className="subtitle">
            Have questions or concerns? Send us a message.
          </p>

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

            <label>Message</label>
            <textarea
              name="message"
              placeholder="Write your message here..."
              value={formData.message}
              onChange={handleChange}
            ></textarea>

            <button type="submit">Send Message</button>
          </form>
        </section>
      </div>
    </main>
  );
}

export default Contact;