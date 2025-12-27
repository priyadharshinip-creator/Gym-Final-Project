import { useContext } from "react";
import { MemberContext } from "../context/MemberContext";
import "./Attendance.css";

export default function Attendance() {
  const { members, markAttendance } = useContext(MemberContext);

  return (
    <div className="attendance-page">
      <h1>Attendance</h1>

      {members.length === 0 ? (
        <p>No members available.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Plan</th>
              <th>Attendance Count</th>
              <th>Last Check-In</th>
              <th>Check-In</th>
            </tr>
          </thead>

          <tbody>
            {members.map((m, index) => (
              <tr key={index}>
                <td>{m.name}</td>
                <td>{m.plan}</td>
                <td>{m.attendanceCount}</td>
                <td>{m.lastCheckIn || "Never"}</td>
                <td>
                  <button onClick={() => markAttendance(m.email)}>
                    Mark Present
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
