import { AppBar, Toolbar } from "@mui/material";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import { Link } from "react-router-dom";
import "./MuiAppBar.css";

export default function MuiAppBar() {
  return (
    <AppBar position="sticky" color="default" elevation={1}>
      <Toolbar className="navbar">

        {/* LOGO */}
        <div className="logo">
          <FitnessCenterIcon className="logo-icon" />
          <h1>GymPro</h1>
        </div>

        {/* NAV LINKS */}
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/membership">Membership</Link>
          <Link to="/members">Members</Link>
          <Link to="/payments">Payments</Link>
          <Link to="/attendance">Attendance</Link>
          <Link to="/services">Services</Link>
          <Link to="/dashboard">Dashboard</Link>
          
        </div> 

        {/* ACTION BUTTONS */}
        <div className="nav-actions">
          <Link to="/login">
            <button className="login-btn">Login</button>
          </Link>
        </div>

      </Toolbar>
    </AppBar>
  );
}
