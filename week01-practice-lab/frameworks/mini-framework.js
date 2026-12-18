// A toy framework in 20 lines. Real ones do far more.
function escapeHTML(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function createApp({ root, state, view, actions }) {
  function render() {
    root.innerHTML = view(state);
  }

  document.addEventListener("click", (event) => {
    const name = event.target.dataset.action;
    if (!name) return;
    actions[name](state, Number(event.target.dataset.id));
    render();
  });

  render();
}
