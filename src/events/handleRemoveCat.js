import renderCatCombos from "../render/renderCatCombos";
import renderCurrentCatsList from "../render/renderCurrentCatsList";
import renderSelectCatsForm from "../render/renderSelectCatsForm";
import { removeCat } from "../store";

export default function handleRemoveCat(e) {
  if (!e.target.dataset.removeCatId) return;
  removeCat(e.target.dataset.removeCatId);

  renderCurrentCatsList();
  renderSelectCatsForm();
  renderCatCombos();
}