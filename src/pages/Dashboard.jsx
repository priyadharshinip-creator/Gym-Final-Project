import { useContext } from "react";
import { MemberContext } from "../context/MemberContext";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard() {
  const { members } = useContext(MemberContext);
  const navigate = useNavigate();

  const today = new Date();

  // BASIC COUNTS
  const totalMembers = members.length;

  const activeMembers = members.filter(
    (m) => new Date(m.expiryDate) >= today
  ).length;

  const expiredMembers = members.filter(
    (m) => new Date(m.expiryDate) < today
  ).length;

  const attendanceCount = members.reduce(
    (sum, m) => sum + (m.attendanceCount || 0),
    0
  );

  const pendingPayments = members.filter((m) => !m.paid).length;

  // EXTRA LOGIC
  const expiringSoon = members.filter((m) => {
    const diff =
      (new Date(m.expiryDate) - today) / (1000 * 60 * 60 * 24);
    return diff > 0 && diff <= 7;
  }).length;

  return (
    <div className="dashboard">
      {/* TOP CARDS */}
      <div className="cards">
        <div className="card">
          <h3>Total Members</h3>
          <p>{totalMembers}</p>
        </div>

        <div className="card">
          <h3>Active Members</h3>
          <p>{activeMembers}</p>
        </div>

        <div className="card">
          <h3>Attendance</h3>
          <p>{attendanceCount}</p>
        </div>

        <div className="card">
          <h3>Pending Payments</h3>
          <p>{pendingPayments}</p>
        </div>
      </div>

      {/* STATUS + ALERTS (SAME ROW) */}
      <div className="status-alert-container">

        {/* LEFT: MEMBERSHIP STATUS */}
        <div className="progress">
          <h2>Membership Status</h2>
          <div className="circle">
            <span>{activeMembers}/{totalMembers}</span>
            <p>Active</p>
          </div>
        </div>

        {/* CENTER: SUBSCRIPTION STATUS */}
        <div className="status-box">
          <h2>Subscription Status</h2>
          <p className="active">🟢 Active: {activeMembers}</p>
          <p className="expiring">🟡 Expiring Soon: {expiringSoon}</p>
          <p className="expired">🔴 Expired: {expiredMembers}</p>
        </div>

        {/* RIGHT: ALERTS */}
        <div className="alerts-box">
          <h2>Alerts</h2>

          {expiringSoon > 0 && (
            <p className="alert warning">
              ⚠ {expiringSoon} membership(s) expiring soon
            </p>
          )}

          {pendingPayments > 0 && (
            <p className="alert danger">
              🔴 {pendingPayments} payment(s) pending
            </p>
          )}

          {expiringSoon === 0 && pendingPayments === 0 && (
            <p className="alert success">✅ No alerts today</p>
          )}
        </div>
      </div>

      {/* QUICK ACTIONS */}
      <div className="actions">
        <button onClick={() => navigate("/login")}>Add Member</button>
        <button onClick={() => navigate("/attendance")}>Mark Attendance</button>
        <button onClick={() => navigate("/payments")}>View Payments</button>
      </div>
    </div>
  );
}
