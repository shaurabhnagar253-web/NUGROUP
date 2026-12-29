
import "./WebDeployment.css";
import { Link } from "react-router-dom";

export default function WebDeployment() {

  const features = [
    {
      icon: "🌐",
      title: "Domain Setup",
      desc: "Get your own professional website address, such as www.yourbusiness.com."
    },
    {
      icon: "☁️",
      title: "Web Hosting",
      desc: "Host your website on a reliable platform so customers can access it online."
    },
    {
      icon: "🔒",
      title: "SSL Certificate",
      desc: "Secure your website with HTTPS and protect visitors' connections."
    },
    {
      icon: "📱",
      title: "Mobile Responsive",
      desc: "Make your website work smoothly on mobile, tablet and desktop."
    },
    {
      icon: "🚀",
      title: "Website Deployment",
      desc: "Publish your website and make it accessible to customers worldwide."
    },
    {
      icon: "🛠️",
      title: "Technical Support",
      desc: "Get help with deployment issues, updates and basic maintenance."
    }
  ];

  const steps = [
    "Discuss your website requirements",
    "Choose domain and hosting",
    "Prepare and configure your website",
    "Deploy website on the internet",
    "Test website and check security",
    "Hand over your live website"
  ];

  const plans = [
    {
      name: "Basic Deployment",
      price: "₹1599",
      subtitle: "For personal and small websites",
      features: [
        "Website deployment",
        "Basic configuration",
        "Mobile compatibility check",
        "SSL configuration (if supported)",
        "Basic testing"
      ]
    },
    {
      name: "Business Deployment",
      price: "₹30,999",
      subtitle: "For business and professional websites",
      popular: true,
      features: [
        "Everything in Basic",
        "Custom domain connection",
        "Hosting configuration",
        "SSL and HTTPS setup",
        "Performance testing",
        "Deployment support"
      ]
    },
    {
      name: "Premium Support",
      price: "₹50,999",
      subtitle: "For advanced website requirements",
      features: [
        "Everything in Business",
        "Advanced deployment setup",
        "Database connection support",
        "Environment configuration",
        "Backup guidance",
        "30 days basic technical support"
      ]
    }
  ];

  return (
    <div className="deployment-page">

      {/* HERO SECTION */}
      <section className="deploy-hero">

        <div className="deploy-hero-content">
          <span className="deploy-tag">
            PROFESSIONAL WEB SERVICES
          </span>

          <h1>
            Take Your Business <br />
            <span>Online With Us!</span>
          </h1>

          <p>
            We help businesses launch their websites on the internet
            with professional web hosting, domain setup, secure
            deployment and technical support.
          </p>

          <div className="deploy-buttons">
            <Link to="/contact" className="deploy-btn-primary">
              Get Started →
            </Link>

            <a href="#pricing" className="deploy-btn-outline">
              View Pricing
            </a>
          </div>
        </div>

        <div className="deploy-hero-image">
          <div className="deploy-image-icon">🌐</div>
          <h2>Your Website, Live Worldwide!</h2>
          <p>Fast • Secure • Reliable</p>
          <div className="deploy-status">
            <span></span> Website Ready to Launch
          </div>
        </div>

      </section>


      {/* INTRODUCTION */}
      <section className="deploy-intro">
        <h2>What is Web Hosting & Deployment?</h2>

        <p>
          A website is not useful to customers until it is published
          on the internet. Web deployment makes your website live,
          while web hosting provides the online environment where
          your website files and services run.
        </p>

        <p>
          At NU GROUP, we help you configure, deploy and launch
          your website so customers can access your business online
          anytime and from anywhere.
        </p>
      </section>


      {/* FEATURES */}
      <section className="deploy-features">
        <div className="deploy-section-heading">
          <span>OUR SOLUTIONS</span>
          <h2>What We Provide</h2>
          <p>Everything you need to launch your website online.</p>
        </div>

        <div className="deploy-feature-grid">
          {features.map((item, index) => (
            <div className="deploy-feature-card" key={index}>
              <div className="deploy-feature-icon">
                {item.icon}
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>


      {/* PROCESS */}
      <section className="deploy-process">
        <div className="deploy-section-heading">
          <span>HOW WE WORK</span>
          <h2>Our Deployment Process</h2>
          <p>Simple steps to make your website live.</p>
        </div>

        <div className="deploy-process-grid">
          {steps.map((step, index) => (
            <div className="deploy-process-card" key={index}>
              <div className="deploy-step-number">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h3>{step}</h3>
            </div>
          ))}
        </div>
      </section>


      {/* PRICING */}
      <section className="deploy-pricing" id="pricing">

        <div className="deploy-section-heading">
          <span>OUR PACKAGES</span>
          <h2>Affordable Pricing Plans</h2>
          <p>Choose a package according to your business needs.</p>
        </div>

        <div className="deploy-price-grid">

          {plans.map((plan, index) => (
            <div
              className={`deploy-price-card ${
                plan.popular ? "popular-plan" : ""
              }`}
              key={index}
            >

              {plan.popular && (
                <div className="popular-label">
                  MOST POPULAR
                </div>
              )}

              <h3>{plan.name}</h3>
              <p>{plan.subtitle}</p>

              <div className="deploy-price">
                {plan.price}
                <small> / starting price</small>
              </div>

              <ul>
                {plan.features.map((feature, i) => (
                  <li key={i}>
                    <span>✓</span> {feature}
                  </li>
                ))}
              </ul>

              <Link
                to="/contact" className="deploy-plan-btn"> Choose This Plan →
              </Link>

            </div>
          ))}

        </div>

        <p className="deploy-price-note">
          * Final pricing depends on website size and requirements.
          Domain, hosting subscription and third-party charges
          are separate unless included in the quotation.
        </p>

      </section>


      {/* WHY CHOOSE US */}
      <section className="deploy-why">
        <h2>Why Choose NU GROUP?</h2>

        <div className="deploy-why-grid">
          <div>✓ Professional Service</div>
          <div>✓ Affordable Pricing</div>
          <div>✓ Secure Deployment</div>
          <div>✓ Responsive Websites</div>
          <div>✓ Technical Assistance</div>
          <div>✓ Customer Satisfaction</div>
        </div>
      </section>


      {/* CTA */}
      <section className="deploy-cta">
        <h2>Ready to Take Your Business Online?</h2>

        <p>
          Let NU GROUP help you launch your website
          and grow your business digitally.
        </p>

        <Link to="/contact" 
        className="deploy-cta-btn">
          Contact Us Today →
        </Link>
      </section>

    </div>
  );
}
