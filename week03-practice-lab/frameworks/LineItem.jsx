// One line on the receipt. Its label and amount come in as props.
export default function LineItem({ label, amount }) {
  return (
    <li>
      {label}: KES {amount}
    </li>
  );
}
