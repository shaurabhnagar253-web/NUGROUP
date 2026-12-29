
import "./Services.css";
import { Link } from "react-router-dom";

export default function Services() {

  const services = [
    {
      icon: "💻",
      title: "Web Development",
      path: "web-development",
      description: "Modern, responsive and professional websites for businesses."
    },
    {
      icon: "⚙️",
      title: "Software Development",
      path: "software-development",
      description: "Smart software solutions to improve business performance."
    },
    // {
    //   icon: "📱",
    //   title: "Digital Marketing",
    //   path: "digital-marketing",
    //   description: "Grow your business with digital marketing strategies."
    // },


    // {
    //   icon: "🚀",
    //   title: "Business Consulting",
    //   path: "business-consulting",
    //   description: "Creative ideas and strategies for business growth."
    // },
    // {
    //   icon: "🎨",
    //   title: "UI/UX Designing",
    //   path: "ui-ux-designing",
    //   description: "Beautiful and user-friendly website and app designs."
    // },
    {
      icon: "📊",
      title: "Data Analytics",
      path: "data-analytics",
      description: "Transform business data into valuable insights."
    },
    {
      icon: "🔐",
      title: "Cyber Security",
      path: "cyber-security",
      description: "Protect your business data and digital systems."
    },
    {
      icon: "☁️",
      title: "Cloud Computing",
      path: "cloud-computing",
      description: "Reliable cloud solutions for modern businesses."
    },
    {
      icon: "📲",
      title: "Mobile App Development",
      path: "mobile-app-development",
      description: "Powerful Android and iOS mobile applications."
    },
    {
      icon: "🛒",
      title: "E-Commerce Development",
      path: "e-commerce-development",
      description: "Professional online shopping websites and stores."
    },
    {
      icon: "🌐",
      title: "Web Hosting & Deployment",
      path: "web-deployment",
      description: "Deploy and host websites with reliable services."
    },
    {
      icon: "🤖",
      title: "AI & Machine Learning",
      path: "ai-machine-learning",
      description: "Smart AI-powered solutions to automate business tasks."
    }
  ];

  return (
    <section className="services">

      <div className="services-heading">
        <h4>WHAT WE DO</h4>
        <h1>Our Services</h1>
        <p>
          We provide smart solutions to help your business grow.
        </p>
      </div>

      <div className="services-container">

        {services.map((service, index) => (

          <div className="service-card" key={index}>

            <div className="service-icon">
              {service.icon}
            </div>

            <h2>{service.title}</h2>

            <p>{service.description}</p>

            <Link
              to={
                service.path === "web-deployment"
                  ? "/web-deployment"
                  : `/services/${service.path}`
              }
            >
              Learn More →
            </Link>

          </div>

        ))}

      </div>

    </section>
  );
}
