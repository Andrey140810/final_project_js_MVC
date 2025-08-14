export function createFormView() {
  const $rootElement = document.createElement("form");
  $rootElement.className = "donate-form";

  const $donateLabel = document.createElement("label");
  $donateLabel.className = "donate-form__input-label";
  $donateLabel.textContent = "Введите сумму в $";

  $rootElement.appendChild($donateLabel);

  const $donateInput = document.createElement("input");
  $donateInput.className = "donate-form__donate-input";
  $donateInput.name = "amount";
  $donateInput.type = "number";
  $donateInput.min = "1";
  $donateInput.max = "100";

  $donateLabel.appendChild($donateInput);

  const $donateButton = document.createElement("button");
  $donateButton.className = "donate-form__submit-button";
  $donateButton.type = "submit";
  $donateButton.textContent = "Задонатить";
  $donateButton.disabled = true;

  $rootElement.appendChild($donateButton);

  const isValidAmount = (amount) => {
    const value = parseFloat(amount);
    return amount !== "" && !isNaN(value) && value >= 1 && value <= 100;
  };

  const validate = () => {
    const valid = isValidAmount($donateInput.value);
    $donateButton.disabled = !valid;
    return valid;
  };

  const reset = () => {
    ($donateInput.value = ""), ($donateButton.disabled = true);
  };

  const setSubmitHandler = (handler) => {
    $rootElement.addEventListener("submit", (event) => {
      event.preventDefault();
      if (validate()) {
        handler($donateInput.value);
        reset();
      }
    });
  };

  $donateInput.addEventListener("input", validate);

  return {
    $rootElement,
    $donateInput,
    $donateButton,
    getValue: () => $donateInput.value,
    reset,
    validate,
    setSubmitHandler,
  };
}
