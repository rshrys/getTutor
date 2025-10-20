import React from "react";
import "./Dashboard.css";

export default function Dashboard() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent!");
  };

  return (
    <div>
      {/* HEADER */}
      <header className="topbar">
        <div className="wrap">
          <div className="logo">getTutor</div>
          <nav>
            <a href="#home">Home</a>
            <a href="#tutors">Tutors</a>
            <a href="#about">About</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="profile">👤</div>
        </div>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-inner">
          <div className="hero-left">
            <h1>Empowering Students Through Personalized Tutoring</h1>
            <p className="lead">
              Connect with expert tutors anytime, anywhere. Learn at your own
              pace and achieve academic success.
            </p>
            <div className="cta-row">
              <a href="#contact" className="btn">
                Book a Tutor
              </a>
              <a href="#about" className="btn ghost">
                Learn More
              </a>
            </div>
          </div>
          <div className="hero-right">
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=60"
              alt="Tutor session"
              style={{ width: "100%", borderRadius: "12px" }}
            />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="container" id="about">
        <h2 className="section-title">About Our Tutoring</h2>
        <p className="muted">
          We believe every learner deserves a mentor who understands their pace
          and potential.
        </p>
        <div className="about-grid">
          <div>
            <p>
              Our platform connects students with certified tutors in various
              subjects including math, science, languages, and more. Whether
              you're preparing for exams or need help understanding a topic, we
              provide the guidance you need.
            </p>
            <p>
              With flexible schedules, virtual sessions, and personalized study
              plans, getConnect ensures a seamless learning experience tailored
              just for you.
            </p>
          </div>
          <div className="card">
            <h3>Why Choose Us?</h3>
            <ul>
              <li>Qualified and experienced tutors</li>
              <li>Flexible schedules and online sessions</li>
              <li>Affordable learning packages</li>
              <li>One-on-one and group sessions</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="container" id="services">
        <h2 className="section-title">Our Services</h2>
        <p className="muted">
          Comprehensive learning solutions designed for every student.
        </p>
        <div className="grid-3">
          <div className="card">
            <h3>Online Tutoring</h3>
            <p>
              Learn from the comfort of your home with our interactive online
              sessions.
            </p>
          </div>
          <div className="card">
            <h3>Exam Preparation</h3>
            <p>
              Get ready for upcoming exams with focused review classes and mock
              tests.
            </p>
          </div>
          <div className="card">
            <h3>Homework Assistance</h3>
            <p>
              Struggling with homework? Our tutors guide you through step-by-step
              solutions.
            </p>
          </div>
        </div>
      </section>

      {/* TUTORS */}
      <section className="container" id="tutors">
        <h2 className="section-title">Meet Our Tutors</h2>
        <p className="muted">Experts dedicated to helping you achieve your goals.</p>
        <div className="tutors">
          <div className="tutor">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="Tutor"
            />
            <div>
              <h4>Sarah Williams</h4>
              <p className="small">Mathematics Tutor</p>
            </div>
          </div>
          <div className="tutor">
            <img src="https://randomuser.me/api/portraits/men/36.jpg" alt="Tutor" />
            <div>
              <h4>John Davis</h4>
              <p className="small">Science Tutor</p>
            </div>
          </div>
          <div className="tutor">
            <img
              src="https://randomuser.me/api/portraits/women/52.jpg"
              alt="Tutor"
            />
            <div>
              <h4>Emily Chen</h4>
              <p className="small">English Tutor</p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container" id="testimonials">
        <h2 className="section-title">What Students Say</h2>
        <div className="testimonials">
          <div className="testimonial">
            <p>
              “getTutor helped me improve my math grades tremendously. My tutor
              was patient and very clear.”
            </p>
            <p>
              <strong>- Jake M.</strong>
            </p>
          </div>
          <div className="testimonial">
            <p>
              “The flexible sessions fit perfectly with my schedule. Highly
              recommend their English tutoring!”
            </p>
            <p>
              <strong>- Anna L.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="container" id="contact">
        <h2 className="section-title">Get in Touch</h2>
        <p className="muted">
          Book a tutor or ask any questions — we’re here to help you succeed.
        </p>
        <div className="contact-grid">
          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <select required>
              <option>Select Subject</option>
              <option>Advance Database System</option>
              <option>Object Oriented Programming</option>
              <option>System Integration and Architecture</option>
            </select>
            <textarea placeholder="Your Message"></textarea>
            <button className="btn" type="submit">
              Send Message
            </button>
          </form>
          <div>
            <h4>Contact Info</h4>
            <p>📞 +63 912 345 6789</p>
            <p>✉️ support@getconnect.com</p>
            <p>🏫 Quiapo Manila, Arlegy Street, Philippines</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="wrap">
          <p>&copy; 2025 getConnect. All rights reserved.</p>
          <p>
            <a href="#home">Back to top ↑</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
