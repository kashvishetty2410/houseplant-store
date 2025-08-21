import { useDispatch } from "react-redux";
import { increaseQuantity, decreaseQuantity, removeItem } from "../redux/cartSlice";
import "./CartItem.css";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <div className="cart-item-left">
        <img src={item.image} alt={item.name} />
        <div>
          <h4>{item.name}</h4>
          <p>Unit Price: 💲{item.price.toFixed(2)}</p>
        </div>
      </div>
      <div className="cart-item-right">
        <button onClick={() => dispatch(decreaseQuantity(item.id))}>➖</button>
        <span>{item.quantity}</span>
        <button onClick={() => dispatch(increaseQuantity(item.id))}>➕</button>
        <button onClick={() => dispatch(removeItem(item.id))}>🗑 Delete</button>
      </div>
    </div>
  );
}
