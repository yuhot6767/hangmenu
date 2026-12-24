import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Welcome to Campus Cafe</h1>
      <p>Fresh food and drinks ready for you.</p>
      <button onClick={() => navigate("/menu")}>Order Now</button>
    </div>
  );
}
