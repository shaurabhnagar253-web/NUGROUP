
import { useParams, Link } from "react-router-dom";
import "./ServiceDetails.css";

export default function ServiceDetails() {

  const { serviceDetails } = useParams();

  const services = {
    "web-hosting-deployment": {
      icon: "🌐",
      title: "Web Hosting & Deployment",
      subtitle: "Take Your Business Online With Professional Website Deployment",
      about: "We help businesses launch their websites on the internet. From hosting setup to domain connection, SSL security and deployment, we manage the complete process so your website becomes accessible to customers worldwide.",
      features: [
        {
          title: "Website Deployment",
          desc: "Make your website live on the internet so customers can access it anytime."
        },
        {
          title: "Domain Configuration",
          desc: "Connect your business domain name, such as www.yourcompany.com."
        },
        {
          title: "Web Hosting Setup",
          desc: "Configure reliable hosting to store and serve your website files."
        },
        {
          title: "GitHub Integration",
          desc: "Connect your project with GitHub for easy code management and updates."
        },
        {
          title: "SSL Certificate",
          desc: "Configure HTTPS to provide a secure connection to your website."
        },
        {
          title: "Performance Optimization",
          desc: "Improve website loading speed and overall performance."
        }
      ],
      platforms: ["Vercel", "Netlify", "GitHub", "cPanel"],
      process: [
        "Understand Your Project",
        "Prepare Website Files",
        "Configure Hosting",
        "Connect Domain",
        "Test & Launch Website"
      ],
      benefits: [
        "Your business becomes available online",
        "Customers can visit your website anytime",
        "Professional business identity",
        "Secure HTTPS connection",
        "Easy website updates",
        "Reach customers worldwide"
      ]
    }
  };

  const service = services[serviceDetails];

  if (!service) {
    return (
      <div className="service-not-found">
        <h2>Service Details Coming Soon</h2>
        <Link to="/services">Back to Services</Link>
      </div>
    );
  }

  return (
    <div className="details-page">

      {/* Hero Section */}
      <section className="details-hero">
        <div className="details-hero-content">
          <span className="details-icon">{service.icon}</span>

          <h1>{service.title}</h1>

          <p>{service.subtitle}</p>

          <Link to="/contact" className="details-btn">
            Get Started →
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="details-section">
        <h2>About This Service</h2>
        <p>{service.about}</p>
      </section>

      {/* Features */}
      <section className="details-section">
        <h2>What We Offer</h2>

        <div className="details-grid">
          {service.features.map((item, index) => (
            <div className="details-card" key={index}>
              <h3>✓ {item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Platforms */}
      <section className="details-section platform-section">
        <h2>Platforms & Technologies</h2>
        <p>We work with popular tools and hosting platforms.</p>

        <div className="platform-list">
          {service.platforms.map((platform, index) => (
            <span key={index}>{platform}</span>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="details-section">
        <h2>How We Work</h2>

        <div className="process-grid">
          {service.process.map((step, index) => (
            <div className="process-card" key={index}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{step}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="details-section">
        <h2>Why Choose Our Service?</h2>

        <div className="benefits-grid">
          {service.benefits.map((benefit, index) => (
            <div className="benefit-item" key={index}>
              <span>✓</span>
              {benefit}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="details-cta">
        <h2>Ready to Take Your Business Online?</h2>
        <p>
          Let us help you launch your website and grow your business digitally.
        </p>

        <Link to="/contact" className="details-btn">
          Contact Us Today →
        </Link>
      </section>

    </div>
  );
}
