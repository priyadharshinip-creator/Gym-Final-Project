import { useContext } from "react";
import { MemberContext } from "../context/MemberContext";
import "./MemberList.css";

export default function MemberList() {
  const { members, endMembership } = useContext(MemberContext);

  const getStatus = (expiryDate) => {
    const today = new Date();
    const exp = new Date(expiryDate);
    const diffDays = Math.ceil((exp - today) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return "Expired ❌";
    if (diffDays <= 7) return "Expiring Soon ⚠️";
    return "Active ✅";
  };

  return (
    <div className="members-page">
      <h1>Members List</h1>

      {members.length === 0 ? (
        <p>No members registered yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Plan</th>
              <th>Start Date</th>
              <th>Expiry Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {members.map((m, index) => (
              <tr key={index}>
                <td>{m.name}</td>
                <td>{m.plan}</td>
                <td>{m.startDate}</td>
                <td>{m.expiryDate}</td>
                <td>{getStatus(m.expiryDate)}</td>
                <td>
                  {getStatus(m.expiryDate).includes("Active") ? (
                    <button
                      onClick={() => endMembership(m.email)}
                      style={{
                        background: "crimson",
                        color: "white",
                        border: "none",
                        padding: "6px 10px",
                        cursor: "pointer"
                      }}
                    >
                      End Membership
                    </button>
                  ) : (
                    "-"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
