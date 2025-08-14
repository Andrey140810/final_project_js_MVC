export function createAppController(model, appView, formView, listView) {
  function updateUI() {
    const { total, donates } = model.getState();
    appView.updateTotal(total);
    listView.render(donates, handleDelete);
  }

  function handleAdd(amount) {
    const result = model.addDonate(amount);
    if (result.success) {
      updateUI();
    }
  }

  function handleDelete(id) {
    const result = model.removeDonate(id);
    if (result.success) {
      updateUI();
    }
  }

  return {
    init() {
      formView.setSubmitHandler(handleAdd);
      updateUI();
    },
  };
}
