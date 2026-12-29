
import {
  createBrowserRouter,
  RouterProvider,
  Outlet
} from "react-router-dom";

import "./App.css";

import Nav from "./Componet/Nav";
import Home from "./Componet/Home";
import About from "./Componet/About";
import Services from "./Componet/Services";
import Contact from "./Componet/Contact";
import Footer from "./Componet/Footer";
import ServiceDetails from "./Componet/ServiceDetails";

import Login from "./LoginPage/Login";
import WebDevelopment from "./WebDevelopment/WebDevelopment";
import SoftwareDevelopment from "./SoftwareDevelopment/SoftwareDevelopment";
import DataAnalytics from "./DataAnalytics/DataAnalytics";

function Layout() {
  return (
    <>
      <Nav />
      <Outlet />
      <Footer />
    </>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "about",
        element: <About />
      },
      {
        path: "services",
        element: <Services />
      },
      {
        path: "contact",
        element: <Contact />
      },

      // Web Development page
      {
        path: "services/web-development",
        element: <WebDevelopment />
      },

      // Other service pages
      {
        path: "services/:serviceName",
        element: <ServiceDetails />
      },

      // Web Hosting & Deployment
      {
        path: "web-deployment",
        element: <ServiceDetails />
      },

  {
  path: "services/software-development",
  element: <SoftwareDevelopment />
},

{
  path: "/services/data-analytics",
  element: <DataAnalytics/>
}
    ]
  },

  {
    path: "loginp",
    element: <Login />
  }

]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
