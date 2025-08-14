export function createAppView() {
  const $rootElement = document.createElement("div");
  $rootElement.className = "app";

  const $heading = document.createElement("h1");
  $heading.className = "total-amount";
  $heading.textContent = "Итого: $";

  const $headingSpan = document.createElement("span");
  $headingSpan.textContent = "0";

  $rootElement.appendChild($heading);
  $heading.appendChild($headingSpan);

  return {
    $rootElement,
    $headingSpan,

    updateTotal(total) {
      $headingSpan.textContent = total;
    },
  };
}
