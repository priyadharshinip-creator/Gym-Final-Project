import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { MemberContext } from "../context/MemberContext";
import "./MembershipPlans.css";

export default function MembershipPlans() {
  const { setSelectedPlan } = useContext(MemberContext);
  const navigate = useNavigate();

  const plans = [
    {
      name: "Monthly",
      price: 1000,
      popular: false,
      features: [
        "Gym access (Regular hours)",
        "Basic trainer support",
        "Locker facility"
      ]
    },
    {
      name: "Quarterly",
      price: 2500,
      popular: true,
      features: [
        "Extended gym hours",
        "Group workout sessions",
        "Diet guidance"
      ]
    },
    {
      name: "Yearly",
      price: 9000,
      popular: false,
      features: [
        "24/7 Gym access",
        "Personal trainer support",
        "Progress tracking"
      ]
    }
  ];

  const handleChoosePlan = (plan) => {
    setSelectedPlan(plan);
    navigate("/login");
  };

  return (
    <div className="plans-page">
      <h1 className="plans-title">Membership Plans</h1>
      <p className="plans-subtitle">
        Choose a plan that matches your fitness goals
      </p>

      <div className="plans-container">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`plan-card ${plan.popular ? "popular" : ""}`}
          >
            {plan.popular && (
              <div className="popular-badge">Most Popular</div>
            )}

            <h2>{plan.name}</h2>

            <div className="price">₹{plan.price}</div>

            <ul className="features">
              {plan.features.map((f, i) => (
                <li key={i}>✔ {f}</li>
              ))}
            </ul>

            <button
              className="choose-btn"
              onClick={() => handleChoosePlan(plan)}
            >
              Choose Plan
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
