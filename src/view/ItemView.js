export function createItemView({ id, amount, date, onDelete }) {
  function correctDate(date) {
    const day = String(date.getDate()).padStart(2, "0");
    let month = date.getMonth() + 1;
    month = String(month).padStart(2, "0");
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");
    return `${day}/${month}/${year}, ${hours}:${minutes}:${seconds}`;
  }
  const $rootElement = document.createElement("div");
  $rootElement.className = "donate-item";
  $rootElement.innerHTML = `${correctDate(date)} - <b>&nbsp$${amount}</b>`;

  const $deleteButton = document.createElement("button");
  $deleteButton.className = "delete-button";
  $deleteButton.textContent = "Удалить";
  $rootElement.appendChild($deleteButton);

  $deleteButton.addEventListener("click", () => onDelete(id));

  return {
    $rootElement,
    id,
  };
}
