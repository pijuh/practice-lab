import { Link, useNavigate, useParams } from "react-router";
import { useFetch } from "../src/useFetch.js";
import { useOrder } from "../src/OrderContext.jsx";

// Answer for the React #9 challenge: the item page also links back to the menu.
export default function ItemPage() {
  const { id } = useParams();
  const { data: menu, loading } = useFetch("/menu.json");
  const { addItem } = useOrder();
  const navigate = useNavigate();

  if (loading) return <p>Loading...</p>;
  const item = menu.find((m) => m.id === Number(id));
  if (!item) return <p>No item with id {id}. <Link to="/menu">Back to the menu</Link></p>;

  function addAndGo() {
    addItem(item);
    navigate("/order");
  }

  return (
    <section>
      <h2>{item.label}</h2>
      <p>KES {item.amount}</p>
      <button onClick={addAndGo}>Add {item.label}</button>
      <p>
        <Link to="/menu">Back to the menu</Link>
      </p>
    </section>
  );
}
