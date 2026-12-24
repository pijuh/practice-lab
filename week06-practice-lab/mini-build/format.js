// One padded receipt line, like in the modules lesson.
export default function formatLine(name, price) {
  return name.padEnd(10, ".") + String(price).padStart(6);
}
