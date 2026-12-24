import { Link, useParams } from "react-router-dom";
import { menu } from "../data/menu";

export default function FoodDetail() {
  const { id } = useParams();
  const item = menu.find((food) => food.id === Number(id));

  if (!item) {
    return (
      <div>
        <h2>Item not found</h2>
        <Link to="/menu">Back to Menu</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>
        {item.icon} {item.name}
      </h1>
      <p>Category: {item.category}</p>
      <p>Price: ${item.price.toFixed(2)}</p>
      <p>Status: {item.available ? "Available" : "Unavailable"}</p>
      <Link to="/menu">Back to Menu</Link>
    </div>
  );
}
