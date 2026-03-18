import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/traffic">Traffic</Link>
      <Link to="/ai">AI Engine</Link>
      <Link to="/emergency">Emergency</Link>
      <Link to="/analytics">Analytics</Link>
    </div>
  );
}

export default Navbar;