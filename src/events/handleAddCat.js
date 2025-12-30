import renderCurrentCatsList from "../render/renderCurrentCatsList";
import renderSelectCatsForm from "../render/renderSelectCatsForm";
import { addCat } from "../store";

const parseEye = (traitStr) => {
  if (traitStr.includes('pale')) return 1;
  if (traitStr.includes('medium')) return 2;
  if (traitStr.includes('deep')) return 3;
}

const parseTraits = (traitsStr) => {
  const rawArr = traitsStr.toLowerCase().trim().split('\n')
  return rawArr.map((traitStr, idx) => {
    if (idx === rawArr.length - 1) return parseEye(traitStr);

    const match = traitStr.match(/\((\d+)\)/);
    return parseInt(match[1])
  })
}

export default function handleAddCat(e) {
  e.preventDefault();
  const formData = new FormData(e.target);
  const newCat = Object.fromEntries(formData);

  newCat.traits = parseTraits(newCat.traits)
  newCat.isTestable = false;
  newCat.createdAt = new Date().toISOString()
  console.log('newCat:', newCat);

  addCat(newCat);
  e.target.reset();

  renderCurrentCatsList();
  renderSelectCatsForm();
};