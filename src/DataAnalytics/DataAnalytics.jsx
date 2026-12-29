
import "./DataAnalytics.css";
import { Link } from "react-router-dom";

export default function DataAnalytics() {

  const features = [
    {
      icon: "📊",
      title: "Data Visualization",
      desc: "Convert complex business data into easy-to-understand charts and graphs."
    },
    {
      icon: "📈",
      title: "Business Intelligence",
      desc: "Understand business performance and make better business decisions."
    },
    {
      icon: "📋",
      title: "Data Reporting",
      desc: "Get organized and meaningful reports about your business activities."
    },
    {
      icon: "📉",
      title: "Sales Analysis",
      desc: "Analyze sales performance, revenue and customer purchasing trends."
    },
    {
      icon: "🗄️",
      title: "Data Management",
      desc: "Organize, clean and manage business data efficiently."
    },
    {
      icon: "🎯",
      title: "Business Insights",
      desc: "Identify trends, opportunities and areas where your business can improve."
    }
  ];

  const solutions = [
    {
      icon: "💰",
      title: "Sales Analytics",
      desc: "Track sales, revenue and business growth."
    },
    {
      icon: "👥",
      title: "Customer Analytics",
      desc: "Understand customer behavior and preferences."
    },
    {
      icon: "📦",
      title: "Inventory Analytics",
      desc: "Monitor stock levels and product performance."
    },
    {
      icon: "🏢",
      title: "Business Dashboard",
      desc: "View important business information in one place."
    },
    {
      icon: "📑",
      title: "Excel Reporting",
      desc: "Create organized Excel reports and summaries."
    },
    {
      icon: "📊",
      title: "Power BI Dashboard",
      desc: "Create interactive dashboards and visual reports."
    }
  ];

  const process = [
    "Understand your business requirements",
    "Collect available business data",
    "Clean and organize the data",
    "Analyze data and identify trends",
    "Create reports and dashboards",
    "Present insights and recommendations"
  ];

  const plans = [
    {
      name: "Basic Analytics",
      price: "₹1,999",
      desc: "For small businesses",
      features: [
        "Basic data analysis",
        "Excel data organization",
        "Simple charts and graphs",
        "Basic business report",
        "Data summary"
      ]
    },
    {
      name: "Business Analytics",
      price: "₹4,999",
      desc: "For growing businesses",
      popular: true,
      features: [
        "Everything in Basic",
        "Advanced data analysis",
        "Interactive dashboard",
        "Sales performance analysis",
        "Business insights",
        "Professional reporting"
      ]
    },
    {
      name: "Advanced Analytics",
      price: "₹9,999",
      desc: "For advanced requirements",
      features: [
        "Everything in Business",
        "Advanced dashboards",
        "Multiple data sources",
        "Detailed performance reports",
        "Trend analysis",
        "Customized reporting"
      ]
    }
  ];

  return (
    <div className="analytics-page">

      {/* HERO SECTION */}

      <section className="analytics-hero">

        <div className="analytics-hero-content">

          <span className="analytics-tag">
            PROFESSIONAL DATA ANALYTICS SERVICES
          </span>

          <h1>
            Turn Your Data
            <br />
            Into <b>Business Growth!</b>
          </h1>

          <p>
            Make smarter business decisions with professional
            data analysis, interactive dashboards, meaningful
            reports and valuable business insights.
          </p>

          <div className="analytics-buttons">

            <Link to="/contact" className="analytics-primary-btn">
              Get Started →
            </Link>

            <a href="#analytics-pricing" className="analytics-outline-btn">
              View Pricing
            </a>

          </div>

        </div>

        <div className="analytics-hero-card">

          <div className="analytics-chart-icon">📊</div>

          <h2>Smart Data Insights</h2>

          <p>Analyze • Visualize • Grow</p>

          <div className="analytics-chart">
            <div style={{ height: "45%" }}></div>
            <div style={{ height: "75%" }}></div>
            <div style={{ height: "55%" }}></div>
            <div style={{ height: "95%" }}></div>
            <div style={{ height: "65%" }}></div>
          </div>

          <div className="analytics-card-bottom">
            Data-Driven Business Decisions
          </div>

        </div>

      </section>


      {/* ABOUT */}

      <section className="analytics-about">

        <h2>What is Data Analytics?</h2>

        <p>
          Data Analytics is the process of collecting, cleaning,
          organizing and analyzing data to discover useful
          information, patterns and trends.
        </p>

        <p>
          At NU GROUP, we help businesses understand their
          sales, customers, products and performance through
          professional reports and interactive dashboards.
        </p>

      </section>


      {/* FEATURES */}

      <section className="analytics-features">

        <div className="analytics-heading">

          <span>OUR EXPERTISE</span>

          <h2>What We Offer</h2>

          <p>
            Transform your business data into meaningful information.
          </p>

        </div>

        <div className="analytics-grid">

          {features.map((item, index) => (

            <div className="analytics-feature-card" key={index}>

              <div className="analytics-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

            </div>

          ))}

        </div>

      </section>


      {/* SOLUTIONS */}

      <section className="analytics-solutions">

        <div className="analytics-heading">

          <span>BUSINESS SOLUTIONS</span>

          <h2>What We Can Analyze</h2>

          <p>
            Useful analytics solutions for different business needs.
          </p>

        </div>

        <div className="analytics-solutions-grid">

          {solutions.map((item, index) => (

            <div className="analytics-solution-card" key={index}>

              <span>{item.icon}</span>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

            </div>

          ))}

        </div>

      </section>


      {/* TOOLS */}

      <section className="analytics-tools">

        <div className="analytics-heading">

          <span>TECHNOLOGY</span>

          <h2>Tools & Technologies</h2>

          <p>
            Tools used for analyzing, managing and visualizing data.
          </p>

        </div>

        <div className="analytics-tools-grid">

          <div>📗 Microsoft Excel</div>
          <div>📊 Power BI</div>
          <div>🐍 Python</div>
          <div>🗄️ SQL & MySQL</div>
          <div>📈 Data Visualization</div>
          <div>📋 Business Reporting</div>

        </div>

      </section>


      {/* PROCESS */}

      <section className="analytics-process">

        <div className="analytics-heading">

          <span>HOW WE WORK</span>

          <h2>Our Data Analytics Process</h2>

        </div>

        <div className="analytics-process-grid">

          {process.map((step, index) => (

            <div className="analytics-process-card" key={index}>

              <span>
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3>{step}</h3>

            </div>

          ))}

        </div>

      </section>


      {/* PRICING */}

      <section className="analytics-pricing" id="analytics-pricing">

        <div className="analytics-heading">

          <span>OUR PACKAGES</span>

          <h2>Affordable Analytics Plans</h2>

          <p>
            Select a package according to your business requirements.
          </p>

        </div>

        <div className="analytics-price-grid">

          {plans.map((plan, index) => (

            <div
              className={`analytics-price-card ${
                plan.popular ? "analytics-popular" : ""
              }`}
              key={index}
            >

              {plan.popular && (
                <span className="analytics-popular-label">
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

              <Link to="/contact" className="analytics-plan-btn">
                Choose This Plan →
              </Link>

            </div>

          ))}

        </div>

        <p className="analytics-price-note">
          * Prices are indicative starting prices. Final charges
          depend on data volume, complexity, number of reports
          and dashboard requirements. Third-party software
          subscriptions may be extra.
        </p>

      </section>


      {/* WHY CHOOSE US */}

      <section className="analytics-why">

        <h2>Why Choose NU GROUP?</h2>

        <div className="analytics-why-grid">

          <div>✓ Data-Driven Solutions</div>
          <div>✓ Easy-to-Understand Reports</div>
          <div>✓ Professional Dashboards</div>
          <div>✓ Business-Focused Insights</div>
          <div>✓ Customized Analytics</div>
          <div>✓ Technical Assistance</div>

        </div>

      </section>


      {/* CTA */}

      <section className="analytics-cta">

        <h2>Ready to Understand Your Business Data?</h2>

        <p>
          Let's turn your business data into meaningful
          insights and smarter decisions.
        </p>

        <Link to="/contact">
          Discuss Your Project →
        </Link>

      </section>

    </div>
  );
}
