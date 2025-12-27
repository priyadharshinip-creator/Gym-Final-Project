import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./Home.css";

const images = [
    "https://png.pngtree.com/thumb_back/fh260/background/20230516/pngtree-large-room-full-of-equipment-in-a-gym-image_2549099.jpg",
  "https://atharvitsolutions.com/wp-content/uploads/2022/02/young-fitness-man-studio_7502-5004.jpg",
  "https://t3.ftcdn.net/jpg/04/29/35/62/360_F_429356296_CVQ5LkC6Pl55kUNLqLisVKgTw9vjyif1.jpg",
  
];

export default function Home() {
  const navigate = useNavigate();

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* HERO SECTION */}
      <div
        className="hero"
        style={{ backgroundImage: `url(${images[index]})` }}
      >
        <div className="overlay"></div>

        <div className="hero-content">
          <h1>KEEP YOUR BODY FITNESS WITH WORKOUTS..</h1>
          <p>
            YOUR FITNESS YOUR VICTORY
          </p>
          <button onClick={() => navigate("/membership")}>
            Explore Memberships
            </button>

        </div>
      </div>

      
    </>
  );
}
