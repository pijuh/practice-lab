// One line on the receipt. onRemove is optional: the Tip line has no Remove button.
export default function LineItem({ label, amount, onRemove }) {
  return (
    <li>
      {label}: KES {amount}
      {onRemove && <button onClick={onRemove}>Remove {label}</button>}
    </li>
  );
}
