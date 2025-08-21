import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';
import { useSelector } from 'react-redux';

export default function ShoppingCart() {
  const items = useSelector(state => state.cart.items);

  return (
    <div style={{ padding: '1rem' }}>
      <h2>Shopping Cart</h2>
      <div>
        {items.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          items.map(item => <CartItem key={item.id} item={item} />)
        )}
      </div>
      <CartSummary />
    </div>
  );
}
