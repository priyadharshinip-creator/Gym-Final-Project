import { useState, useContext } from "react";
import { MemberContext } from "../context/MemberContext";
import "./Login.css";

export default function Login() {
  const { addMember, selectedPlan } = useContext(MemberContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // ✅ FIRST

    if (!selectedPlan) {
      alert("Please select a membership plan first");
      return;
    }

    const startDate = new Date();

        let expiryDate = new Date(startDate);

        if (selectedPlan.name === "Monthly") {
        expiryDate.setDate(startDate.getDate() + 30);
        } else if (selectedPlan.name === "Quarterly") {
        expiryDate.setDate(startDate.getDate() + 90);
        } else if (selectedPlan.name === "Yearly") {
        expiryDate.setDate(startDate.getDate() + 365);
        }

        addMember({
        ...formData,
        plan: selectedPlan.name,
        price: selectedPlan.price,
        startDate: startDate.toDateString(),
        expiryDate: expiryDate.toDateString(),
        paid: false,
        service: "None",
        paidDate: null
        });

    alert("Member registered successfully!");
    setFormData({ name: "", email: "", phone: "" });
  };

  return (
    <div className="login-page">
      <h1>Member Registration</h1>

      <form onSubmit={handleSubmit} className="login-form">
        <label>Name</label>
        <input
          type="text"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
        />

        <label>Phone</label>
        <input
          type="text"
          name="phone"
          required
          value={formData.phone}
          onChange={handleChange}
        />

        <label>Selected Plan</label>
        <input
          type="text"
          value={`${selectedPlan.name} - ₹${selectedPlan.price}`}
          readOnly
        />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}
