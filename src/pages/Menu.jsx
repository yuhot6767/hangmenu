import { menu } from "../data/menu";
import FoodCard from "../components/FoodCard";

export default function Menu() {
  return (
    <div>
      <h1>Campus Cafe Menu</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
        {menu.map((item) => (
          <FoodCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
