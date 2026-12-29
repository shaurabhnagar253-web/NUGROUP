
import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact">

      <div className="contact-heading">
        <h4>GET IN TOUCH</h4>
        <h1>Contact Us</h1>
        <p>Have a project in mind? Let's work together.</p>
      </div>

      <div className="contact-container">

        <div className="contact-info">
          <h2>Let's Talk</h2>
          <p>We are ready to help you grow your business.</p>

          <h3>📧 Email</h3>
          <p>shaurabhnagar253@gmail.com </p>

          <h3>📞 Phone</h3>
          <p>+91 9026-2919-22</p>

          <h3>📍 Location</h3>
          <p>Lucknow, Uttar Pradesh, India</p>
        </div>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="text" placeholder="Subject" />
          <textarea placeholder="Your Message" rows="5" required />

          <button type="submit">Send Message</button>
        </form>

      </div>

    </section>
  );
}
