
import "./About.css";

export default function About() {
  return (
    <section className="about">

      <div className="about-content">
        <h4>ABOUT NU GROUP</h4>

        <h1>We Build Ideas Into Reality</h1>

        <p>
          NU GROUP is a growing business group focused on
          innovation, technology and business development.
          Our mission is to create valuable solutions and
          build long-term relationships.
        </p>

        <button>Learn More</button>
      </div>

      <div className="about-stats">
        <div>
          <h2>01+</h2>
          <p>Years of Vision</p>
        </div>

        <div>
          <h2>100%</h2>
          <p>Commitment</p>
        </div>

        <div>
          <h2>24/7</h2>
          <p>Innovation</p>
        </div>
      </div>

    </section>
  );
}
