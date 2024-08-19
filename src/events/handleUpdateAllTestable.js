import renderSelectCatsForm from "../render/renderSelectCatsForm";
import renderCatCombos from "../render/renderCatCombos";
import { updateAllCatsIsTestableByGender } from "../store";
import { CLEAR, SELECT } from "../constants";

export default function handleUpdateAllTestable(e) {
  const { gender, action } = e.target.dataset;
  if (!gender && !action) return;

  if (action === SELECT) updateAllCatsIsTestableByGender(gender, true);
  if (action === CLEAR) updateAllCatsIsTestableByGender(gender, false);

  renderSelectCatsForm();
  renderCatCombos();
}