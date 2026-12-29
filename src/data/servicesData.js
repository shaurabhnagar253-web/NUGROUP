
const services = [
  {
    id: "web-development",
    icon: "💻",
    title: "Web Development",
    description: "Modern, responsive and professional websites for businesses.",
    about: "We create modern, fast, secure and responsive websites that help businesses build their online presence and grow digitally.",
    features: [
      "Business Website Development",
      "E-Commerce Website Development",
      "Responsive Mobile-Friendly Design",
      "React JS Development",
      "Frontend & Backend Development",
      "Database Integration",
      "Admin Dashboard",
      "Contact Forms & API Integration",
      "Website Speed Optimization",
      "SEO-Friendly Structure"
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "React JS", "Node.js", "Java", "MySQL"],
    process: ["Requirement Analysis", "UI/UX Design", "Development", "Testing", "Deployment"],
    benefits: ["Professional Online Presence", "Mobile Compatibility", "Fast Performance", "Easy Management"]
  },
  {
    id: "software-development",
    icon: "⚙️",
    title: "Software Development",
    description: "Smart software solutions to improve business performance.",
    about: "We develop customized software to automate business operations and improve productivity.",
    features: [
      "Custom Business Software",
      "Desktop Applications",
      "Inventory Management",
      "Employee Management",
      "Billing & Invoice System",
      "Database Management",
      "User Authentication",
      "Admin Dashboard",
      "Reports & Analytics",
      "Software Maintenance"
    ],
    technologies: ["Java", "Spring Boot", "React", "MySQL", "Python", "REST API"],
    process: ["Business Analysis", "Planning", "Software Design", "Development", "Testing & Support"],
    benefits: ["Business Automation", "Time Saving", "Improved Productivity", "Centralized Data"]
  },
  {
    id: "digital-marketing",
    icon: "📱",
    title: "Digital Marketing",
    description: "Grow your business with digital marketing strategies.",
    about: "We help businesses reach their target audience and increase online visibility through digital marketing.",
    features: [
      "Search Engine Optimization (SEO)",
      "Social Media Marketing",
      "Google Ads Campaigns",
      "Facebook & Instagram Ads",
      "Content Marketing",
      "Email Marketing",
      "Keyword Research",
      "Competitor Analysis",
      "Lead Generation",
      "Marketing Reports"
    ],
    technologies: ["Google Analytics", "Google Ads", "Meta Ads", "Search Console", "Canva"],
    process: ["Market Research", "Strategy Planning", "Campaign Setup", "Optimization", "Reporting"],
    benefits: ["More Website Traffic", "Brand Awareness", "Lead Generation", "Business Growth"]
  },
  {
    id: "business-consulting",
    icon: "🚀",
    title: "Business Consulting",
    description: "Creative ideas and strategies for business growth.",
    about: "We provide technology and business guidance to help companies improve their operations and digital strategies.",
    features: [
      "Business Strategy Planning",
      "Digital Transformation",
      "Technology Consulting",
      "Business Process Analysis",
      "IT Infrastructure Planning",
      "Growth Strategy",
      "Market Research",
      "Project Planning"
    ],
    technologies: ["Business Analytics", "CRM", "ERP", "Project Management Tools"],
    process: ["Business Analysis", "Problem Identification", "Strategy Development", "Implementation"],
    benefits: ["Better Decision Making", "Reduced Costs", "Improved Efficiency", "Business Growth"]
  },
  {
    id: "ui-ux-designing",
    icon: "🎨",
    title: "UI/UX Designing",
    description: "Beautiful and user-friendly website and app designs.",
    about: "We design attractive and easy-to-use digital experiences for websites and mobile applications.",
    features: [
      "Website UI Design",
      "Mobile App UI Design",
      "UX Research",
      "Wireframing",
      "Interactive Prototypes",
      "Landing Page Design",
      "Dashboard Design",
      "Responsive Layouts",
      "User Journey Mapping"
    ],
    technologies: ["Figma", "Adobe XD", "Photoshop", "Illustrator"],
    process: ["Research", "Wireframe", "Visual Design", "Prototype", "Testing"],
    benefits: ["Better User Experience", "Modern Interface", "Easy Navigation", "Higher Engagement"]
  },
  {
    id: "data-analytics",
    icon: "📊",
    title: "Data Analytics",
    description: "Transform business data into valuable insights.",
    about: "We turn business data into useful information that supports better decisions and business strategies.",
    features: [
      "Data Collection",
      "Data Cleaning",
      "Data Visualization",
      "Business Reporting",
      "Sales Analysis",
      "Customer Analysis",
      "Dashboard Development",
      "Performance Tracking"
    ],
    technologies: ["Python", "SQL", "Excel", "Power BI", "Tableau"],
    process: ["Data Collection", "Data Cleaning", "Analysis", "Visualization", "Reporting"],
    benefits: ["Data-Driven Decisions", "Business Insights", "Performance Monitoring", "Better Planning"]
  },
  {
    id: "cyber-security",
    icon: "🔐",
    title: "Cyber Security",
    description: "Protect your business data and digital systems.",
    about: "We help organizations strengthen their digital security and protect important business information.",
    features: [
      "Website Security Audit",
      "Vulnerability Assessment",
      "Data Protection",
      "Security Monitoring",
      "Access Control",
      "Backup Planning",
      "Secure Authentication",
      "Security Recommendations"
    ],
    technologies: ["Linux", "Networking", "Security Tools", "Encryption", "Firewalls"],
    process: ["Security Assessment", "Risk Analysis", "Protection Planning", "Implementation", "Monitoring"],
    benefits: ["Data Protection", "Reduced Security Risks", "Secure Systems", "Business Continuity"]
  },
  {
    id: "cloud-computing",
    icon: "☁️",
    title: "Cloud Computing",
    description: "Reliable cloud solutions for modern businesses.",
    about: "We help businesses use cloud infrastructure to host, manage and scale their applications.",
    features: [
      "Cloud Hosting",
      "Cloud Storage",
      "Cloud Migration",
      "Server Management",
      "Application Deployment",
      "Database Hosting",
      "Backup & Recovery",
      "Cloud Monitoring"
    ],
    technologies: ["AWS", "Microsoft Azure", "Google Cloud", "Docker", "Linux"],
    process: ["Cloud Planning", "Infrastructure Setup", "Migration", "Testing", "Monitoring"],
    benefits: ["Scalability", "Flexible Infrastructure", "Remote Accessibility", "Reliable Hosting"]
  },
  {
    id: "mobile-app-development",
    icon: "📲",
    title: "Mobile App Development",
    description: "Powerful Android and iOS mobile applications.",
    about: "We build user-friendly mobile applications to connect businesses with their customers.",
    features: [
      "Android App Development",
      "iOS App Development",
      "User Login & Registration",
      "Push Notifications",
      "Payment Gateway Integration",
      "API Integration",
      "Real-Time Data",
      "App Testing",
      "App Maintenance"
    ],
    technologies: ["React Native", "Flutter", "Java", "Kotlin", "Firebase"],
    process: ["Planning", "UI/UX Design", "Development", "Testing", "App Launch"],
    benefits: ["Better Customer Reach", "Easy Accessibility", "Business Engagement", "Mobile Experience"]
  },
  {
    id: "ecommerce-development",
    icon: "🛒",
    title: "E-Commerce Development",
    description: "Professional online shopping websites and stores.",
    about: "We develop online shopping platforms where businesses can showcase products and sell online.",
    features: [
      "Product Listing",
      "Product Categories",
      "Shopping Cart",
      "Wishlist",
      "User Login & Registration",
      "Online Payment Gateway",
      "Order Management",
      "Admin Dashboard",
      "Product Search & Filters",
      "Order Tracking",
      "Customer Management",
      "Responsive Design"
    ],
    technologies: ["React JS", "Node.js", "Java", "Spring Boot", "MySQL", "Payment APIs"],
    process: ["Store Planning", "UI Design", "Development", "Payment Integration", "Launch"],
    benefits: ["Online Sales", "24/7 Store Availability", "Easy Product Management", "Customer Convenience"]
  },
  {
    id: "web-hosting-deployment",
    icon: "🌐",
    title: "Web Hosting & Deployment",
    description: "Deploy and host websites with reliable services.",
    about: "We help businesses publish their websites online with domain configuration, hosting and deployment services.",
    features: [
      "Website Deployment",
      "Domain Registration Assistance",
      "Hosting Setup",
      "GitHub Integration",
      "Vercel Deployment",
      "Netlify Deployment",
      "Custom Domain Connection",
      "SSL Certificate Setup",
      "DNS Configuration",
      "Website Backup",
      "Performance Monitoring",
      "Deployment Troubleshooting"
    ],
    technologies: ["Git", "GitHub", "Vercel", "Netlify", "cPanel", "DNS", "Linux"],
    process: ["Project Preparation", "GitHub Setup", "Hosting Configuration", "Domain Connection", "Live Deployment"],
    benefits: ["Website Goes Live", "Secure HTTPS", "Global Accessibility", "Easy Updates"]
  },
  {
    id: "ai-machine-learning",
    icon: "🤖",
    title: "AI & Machine Learning",
    description: "Smart AI-powered solutions to automate business tasks.",
    about: "We develop intelligent solutions that use artificial intelligence to automate tasks and improve business workflows.",
    features: [
      "AI Chatbot Development",
      "Business Process Automation",
      "Machine Learning Models",
      "Predictive Analytics",
      "AI API Integration",
      "Document Processing",
      "Data Classification",
      "Custom AI Solutions"
    ],
    technologies: ["Python", "Machine Learning", "TensorFlow", "OpenAI API", "Data Science"],
    process: ["Problem Analysis", "Data Preparation", "Model Development", "Testing", "Integration"],
    benefits: ["Task Automation", "Faster Workflows", "Smart Insights", "Improved Efficiency"]
  }
];

export default services;
