import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import "./CartSummary.css";

export default function CartSummary() {
  const items = useSelector(state => state.cart.items);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = items.reduce((sum, item) => sum + item.quantity * item.price, 0);

  return (
    <div className="cart-summary">
      <div>
        <p>🌱 Total items: {totalCount}</p>
        <p>💲 Total cost: {totalCost.toFixed(2)}</p>
      </div>
      <div>
        <Link to="/products">
          <button>Continue Shopping 🛒</button>
        </Link>
        <button onClick={() => alert("🎉 Checkout Coming Soon!")}>Checkout 🎉</button>
      </div>
    </div>
  );
}
