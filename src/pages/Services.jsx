import { useContext } from "react";
import { MemberContext } from "../context/MemberContext";
import "./Services.css";

export default function Services() {
  const { members, assignService } = useContext(MemberContext);

  const services = [
    "None",
    "Personal Training",
    "Yoga",
    "Cardio",
    "Zumba"
  ];

  return (
    <div className="services-page">
      <h1>Service Management</h1>

      {members.length === 0 ? (
        <p>No members available.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Plan</th>
              <th>Assigned Service</th>
              <th>Assign / Change</th>
            </tr>
          </thead>

          <tbody>
            {members.map((m, index) => (
              <tr key={index}>
                <td>{m.name}</td>
                <td>{m.plan}</td>
                <td>{m.service}</td>
                <td>
                  <select
                    value={m.service}
                    onChange={(e) =>
                      assignService(m.email, e.target.value)
                    }
                  >
                    {services.map((s, i) => (
                      <option key={i} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
