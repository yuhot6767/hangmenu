import { Link } from "react-router-dom";

export default function FoodCard({ item }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "12px", borderRadius: "8px" }}>
      <h3>
        {item.icon} {item.name}
      </h3>
      <p>Category: {item.category}</p>
      <p>Price: ${item.price.toFixed(2)}</p>
      <p>{item.available ? "Available" : "Sold Out"}</p>
      <Link to={`/menu/${item.id}`}>View Details</Link>
    </div>
  );
}
