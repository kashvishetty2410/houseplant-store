import PlantCard from "../components/PlantCard";
import "./ProductListing.css";

const plants = [
  { id: 1, name: 'Fiddle Leaf Fig 🌿', price: 25, category: 'Indoor', image: '/plants/fiddle.jpg' },
  { id: 2, name: 'Snake Plant 🐍', price: 15, category: 'Indoor', image: '/plants/snake.jpg' },
  { id: 3, name: 'Aloe Vera 🌵', price: 10, category: 'Succulents', image: '/plants/aloe.jpg' },
  { id: 4, name: 'Peace Lily 🌸', price: 20, category: 'Indoor', image: '/plants/peace.jpg' },
  { id: 5, name: 'Cactus 🌵', price: 12, category: 'Succulents', image: '/plants/cactus.jpg' },
  { id: 6, name: 'Bamboo Palm 🎍', price: 18, category: 'Outdoor', image: '/plants/bamboo.jpg' },
];

export default function ProductListing() {
  const categories = [...new Set(plants.map(p => p.category))];

  return (
    <div className="products">
      {categories.map(cat => (
        <div key={cat} className="category">
          <h2>{cat} 🌱</h2>
          <div className="product-grid">
            {plants.filter(p => p.category === cat).map(p => (
              <PlantCard key={p.id} plant={p} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
