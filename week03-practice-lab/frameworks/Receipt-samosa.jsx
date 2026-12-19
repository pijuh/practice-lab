import LineItem from "./LineItem.jsx";

// Your turn answer: one more LineItem, for Samosa.
export default function Receipt({ shopName, tip }) {
  return (
    <section>
      <h1>{shopName}</h1>
      <ul>
        <LineItem label="Chai" amount={350} />
        <LineItem label="Mandazi" amount={120} />
        <LineItem label="Samosa" amount={80} />
        <LineItem label="Tip" amount={tip} />
      </ul>
    </section>
  );
}
