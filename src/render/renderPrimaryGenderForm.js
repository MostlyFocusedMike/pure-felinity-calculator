import { getCatsByGender, getPrimaryGender, setPrimaryCatDefault, setPrimaryGender, updateAllCatsIsTestableByGender, updateCat } from "../store";
import renderCatCombos from "./renderCatCombos";
import renderSelectCatsForm from "./renderSelectCatsForm";

export default function renderPrimaryGenderForm() {
  const parentEl = document.querySelector('#primary-gender-form-container')

  const primaryGender = getPrimaryGender();

  const getChecked = (gender) => (primaryGender === gender ? 'checked' : '');

  const primaryGenderForm = document.createElement('form');
  primaryGenderForm.setAttribute('aria-labelledby', 'primary-gender-header')
  primaryGenderForm.id ="primary-gender-form";
  primaryGenderForm.innerHTML = /*html*/`
    <h2 id="primary-gender-header">Select the gender</h2>
    <fieldset>
      <legend>Primary Gender</legend>
      <input type="radio" id="primary-male" value="m" name="gender" ${getChecked('m')}/>
      <label for="primary-male">Male</label>
      <input type="radio" id="primary-female" value="f" name="gender" ${getChecked('f')}/>
      <label for="primary-female">Female</label>
    </fieldset>
  `;

  parentEl.replaceChildren(primaryGenderForm);
  primaryGenderForm.addEventListener('change', (e) => {
    const selectedGender = e.target.value
    const nonPrimaryGender = selectedGender === 'm' ? 'f' : 'm';
    setPrimaryGender(e.target.value);

    updateAllCatsIsTestableByGender(selectedGender, false);
    updateAllCatsIsTestableByGender(nonPrimaryGender, true);

    setPrimaryCatDefault();

    renderSelectCatsForm();
    renderCatCombos();
  });
}