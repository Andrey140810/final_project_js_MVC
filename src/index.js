import { createDonateModel } from "./model/DonateModel";
import { createAppView } from "./view/AppView";
import { createFormView } from "./view/FormView";
import { createListView } from "./view/ListView";
import { createAppController } from "./controller/AppController";
import "./index.css";

document.addEventListener("DOMContentLoaded", function () {
  const model = createDonateModel();
  const appView = createAppView();
  const formView = createFormView();
  const listView = createListView();

  const controller = createAppController(model, appView, formView, listView);

  appView.$rootElement.appendChild(formView.$rootElement);
  appView.$rootElement.appendChild(listView.$rootElement);

  controller.init();

  document.body.appendChild(appView.$rootElement);
});
