import { useContext } from "react";
import { MemberContext } from "../context/MemberContext";
import "./Payments.css";

export default function Payments() {
  const { members, markPaid } = useContext(MemberContext);

  return (
    <div className="payments-page">
      <h1>Payments</h1>

      {members.length === 0 ? (
        <p>No members available.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Plan</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {members.map((m, index) => (
              <tr key={index}>
                <td>{m.name}</td>
                <td>{m.plan}</td>

                <td style={{ color: m.paid ? "green" : "red" }}>
                  {m.paid ? "Paid" : "Pending"}
                </td>

                <td>
                  {!m.paid ? (
                    <button onClick={() => markPaid(m.email)}>
                      Pay Now
                    </button>
                  ) : (
                    <span>Paid on {m.paidDate}</span>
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
