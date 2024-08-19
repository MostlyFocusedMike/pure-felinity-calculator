import renderCatCombos from "../render/renderCatCombos";
import { updateCat, setFalseTestToNonPrimaryCats } from "../store";

export default function handleChangeSelectedCats(e) {
  const { id, checked, type, name: gender } = e.target;

  const isPrimaryGender = type === 'radio';

  isPrimaryGender
    ? setFalseTestToNonPrimaryCats(id, gender)
    : updateCat({ id, isTestable: checked });

  renderCatCombos();
}