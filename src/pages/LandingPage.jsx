import { Link } from "react-router-dom";
import "./LandingPage.css";

export default function LandingPage() {
  return (
    <div className="landing">
      <h1>🌿 Paradise Nursery 🌿</h1>
      <p>
        Welcome to your urban jungle! Discover, nurture, and grow your indoor paradise. 🪴✨
      </p>
      <Link to="/products">
        <button>Get Started 🛒</button>
      </Link>
    </div>
  );
}
