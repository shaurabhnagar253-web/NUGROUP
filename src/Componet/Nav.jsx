
import "./Nav.css";
import { Link } from 'react-router-dom';

export default function Nav() {
  return (
    <>
   
    <div className="Group">

      <div className="imgcompany">
  <img src="/NUGroup.png" alt="NU GROUP Logo" />
  <h2>NU GROUP</h2>
</div>

      <div className="navlinks">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <Link className="loginbtn" to="/loginp">Login</Link>
      {/* <button className="loginbtn">Login</button> */}

    </div>

    {/* <h1>Welcome to 2027--🚀</h1> */}
 </>


  );
}
