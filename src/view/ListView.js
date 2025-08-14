import { createItemView } from "./ItemView";

export function createListView() {
  const $rootElement = document.createElement("div");
  $rootElement.className = "donates-container";

  const $donatesTitle = document.createElement("h2");
  $donatesTitle.className = "donates-container__title";
  $donatesTitle.textContent = "Список донатов";

  const $donatesContainer = document.createElement("div");
  $donatesContainer.className = "donates-container__donates";

  $rootElement.appendChild($donatesTitle);
  $rootElement.appendChild($donatesContainer);

  return {
    $rootElement,
    render(donates, onDelete) {
      $donatesContainer.innerHTML = "";
      donates.forEach((donate) => {
        const itemView = createItemView({ ...donate, onDelete });
        $donatesContainer.appendChild(itemView.$rootElement);
      });
    },
  };
}
