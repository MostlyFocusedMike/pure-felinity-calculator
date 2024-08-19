import renderCatCombos from "../render/renderCatCombos";
import { updateCat } from "../store";

export default function handleChangeSelectedCats(e) {
  const { id, checked } = e.target;
  updateCat({ id, isTestable: checked })
  renderCatCombos();
}