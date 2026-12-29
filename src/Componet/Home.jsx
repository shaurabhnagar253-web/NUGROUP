
import "./Home.css";

export default function Home() {
  return (
    <section className="home">

      <div className="home-content">
        <h4>WELCOME TO NU GROUP</h4>

        <h1>
          Building Ideas.
          <span> Creating Future.</span>
        </h1>

        <p>
          We believe in innovation, creativity and technology.
          NU GROUP is focused on building smart solutions
          and creating opportunities for a better future.
        </p>

        <div className="home-buttons">
          <button>Explore More</button>
          <button className="contact-btn">Contact Us</button>
        </div>
      </div>

      <div className="home-image">
        <img src="/NUGroup.png" alt="NU GROUP" />
      </div>

    </section>
  );
}
