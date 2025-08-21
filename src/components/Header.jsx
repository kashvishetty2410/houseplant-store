import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Header() {
  const items = useSelector(state => state.cart.items);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: '#cde' }}>
      <Link to="/">Paradise Nursery</Link>
      <nav>
        <Link to="/products" style={{ marginRight: '1rem' }}>Products</Link>
        <Link to="/cart">
          🛒 Cart ({totalCount})
        </Link>
      </nav>
    </header>
  );
}
