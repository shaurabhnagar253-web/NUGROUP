
import "./SoftwareDevelopment.css";
import { Link } from "react-router-dom";

export default function SoftwareDevelopment() {

  const features = [
    {
      icon: "💻",
      title: "Custom Software",
      desc: "Software designed according to your business requirements."
    },
    {
      icon: "📊",
      title: "Business Management",
      desc: "Manage employees, customers, sales and daily business activities."
    },
    {
      icon: "🗄️",
      title: "Database Management",
      desc: "Securely store, organize and manage your business information."
    },
    {
      icon: "🔐",
      title: "Software Security",
      desc: "Protect your software and business data with security practices."
    },
    {
      icon: "⚡",
      title: "Automation",
      desc: "Automate repetitive tasks and improve work efficiency."
    },
    {
      icon: "🛠️",
      title: "Maintenance & Support",
      desc: "Get software updates, bug fixes and technical assistance."
    }
  ];

  const process = [
    "Understand client requirements",
    "Plan software features and design",
    "Develop the software",
    "Connect database and backend",
    "Testing and bug fixing",
    "Final deployment and support"
  ];

  const plans = [
    {
      name: "Basic Software",
      price: "₹4,999",
      desc: "For small businesses",
      features: [
        "Basic software development",
        "Simple user interface",
        "Basic functionality",
        "Database integration",
        "Basic testing"
      ]
    },
    {
      name: "Business Software",
      price: "₹9,999",
      desc: "For growing businesses",
      popular: true,
      features: [
        "Custom software development",
        "Admin dashboard",
        "Database management",
        "User authentication",
        "Responsive interface",
        "Testing and deployment"
      ]
    },
    {
      name: "Advanced Software",
      price: "₹19,999",
      desc: "For advanced requirements",
      features: [
        "Advanced custom software",
        "Multiple user roles",
        "Advanced database",
        "API integration",
        "Security implementation",
        "Deployment support"
      ]
    }
  ];

  return (
    <div className="software-page">

      {/* HERO SECTION */}
      <section className="software-hero">

        <div className="software-hero-content">

          <span>PROFESSIONAL SOFTWARE SOLUTIONS</span>

          <h1>
            Smart Software
            <br />
            <b>For Your Business</b>
          </h1>

          <p>
            We develop powerful, secure and user-friendly
            software solutions to simplify your business
            operations and improve productivity.
          </p>

          <div className="software-buttons">
            <Link to="/contact" className="software-primary-btn">
              Get Started →
            </Link>

            <a href="#software-pricing" className="software-outline-btn">
              View Pricing
            </a>
          </div>

        </div>

        <div className="software-hero-card">
          <div>⚙️</div>
          <h2>Smart Business Software</h2>
          <p>Powerful • Secure • Reliable</p>

          <div className="software-card-bottom">
            🚀 Improve Your Business Performance
          </div>
        </div>

      </section>


      {/* ABOUT */}
      <section className="software-about">

        <h2>What is Software Development?</h2>

        <p>
          Software development is the process of designing,
          creating, testing and maintaining computer programs
          that solve business problems.
        </p>

        <p>
          At NU GROUP, we create customized software solutions
          such as management systems, billing software,
          employee management systems and business applications.
        </p>

      </section>


      {/* FEATURES */}
      <section className="software-features">

        <div className="software-heading">
          <span>OUR EXPERTISE</span>
          <h2>What We Offer</h2>
          <p>Complete software solutions for your business.</p>
        </div>

        <div className="software-grid">

          {features.map((item, index) => (
            <div className="software-feature" key={index}>

              <div className="software-icon">{item.icon}</div>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

            </div>
          ))}

        </div>

      </section>


      {/* SOFTWARE TYPES */}
      <section className="software-types">

        <div className="software-heading">
          <span>OUR SOLUTIONS</span>
          <h2>Software We Can Develop</h2>
        </div>

        <div className="software-type-grid">

          <div>🏫 Student Management System</div>
          <div>🏢 Employee Management System</div>
          <div>💰 Billing & Invoice Software</div>
          <div>📦 Inventory Management System</div>
          <div>🏥 Hospital Management System</div>
          <div>🛒 E-Commerce Management Software</div>

        </div>

      </section>


      {/* PROCESS */}
      <section className="software-process">

        <div className="software-heading">
          <span>HOW WE WORK</span>
          <h2>Our Development Process</h2>
        </div>

        <div className="software-process-grid">

          {process.map((step, index) => (
            <div className="software-process-card" key={index}>

              <span>
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3>{step}</h3>

            </div>
          ))}

        </div>

      </section>


      {/* PRICING */}
      <section className="software-pricing" id="software-pricing">

        <div className="software-heading">
          <span>OUR PACKAGES</span>
          <h2>Software Development Pricing</h2>
          <p>Choose a package according to your business needs.</p>
        </div>

        <div className="software-price-grid">

          {plans.map((plan, index) => (

            <div
              className={`software-price-card ${
                plan.popular ? "software-popular" : ""
              }`}
              key={index}
            >

              {plan.popular && (
                <span className="software-popular-label">
                  MOST POPULAR
                </span>
              )}

              <h3>{plan.name}</h3>

              <p>{plan.desc}</p>

              <h2>{plan.price}</h2>

              <small>Starting price</small>

              <ul>
                {plan.features.map((feature, i) => (
                  <li key={i}>✓ {feature}</li>
                ))}
              </ul>

              <Link to="/contact" className="software-plan-btn">
                Choose Plan →
              </Link>

            </div>

          ))}

        </div>

        <p className="software-note">
          * Prices are indicative starting prices. Final cost depends
          on project complexity, features, integrations and development
          requirements. Hosting and third-party charges may be extra.
        </p>

      </section>


      {/* CTA */}
      <section className="software-cta">

        <h2>Have a Software Idea?</h2>

        <p>
          Let's discuss your requirements and build
          the right software solution for your business.
        </p>

        <Link to="/contact">
          Discuss Your Project →
        </Link>

      </section>

    </div>
  );
}
