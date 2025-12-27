import { Link } from "react-router-dom"
import "./Layout.css"

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>🏋️ GymPro</h2>
      <Link to="/">Dashboard</Link>
      <Link to="/members">Members</Link>
      <Link to="/register">Register</Link>
      <Link to="/plans">Plans</Link>
      <Link to="/payments">Payments</Link>
    </div>
  )
}
