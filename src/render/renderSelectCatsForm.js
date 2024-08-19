import handleChangeSelectedCats from "../events/handleChangeSelectedCats";
import { getCatsByGender } from "../store";

const writeHtmlCheckbox = (cat) => {
  const { id, isTestable, name } = cat;
  return /*html*/`
  <div>
    <input type="checkbox" id=${id} name=${id} ${cat.isTestable ? 'checked' : ''} />
    <label for=${id}>${cat.name}</label>
  </div>
  `;
}

export default function renderSelectCatsForm() {
  const parentEl = document.querySelector('#select-cats-form-container')
  const maleCats = getCatsByGender('m');
  const femaleCats = getCatsByGender('f');

  const selectCatsForm = document.createElement('form');
  selectCatsForm.setAttribute('aria-labelledby', 'select-cats-header')
  selectCatsForm.id ="select-cats-form";
  selectCatsForm.innerHTML = /*html*/`
    <h2 id="select-cats-header">Select cats</h2>
    <div id="cat-options">
      <fieldset>
        <legend>Male Cats</legend>
        <div class="grid-container">
          ${maleCats.map(writeHtmlCheckbox).join('')}
        </div>
      </fieldset>
      <fieldset>
        <legend>Female Cats</legend>
        <div class="grid-container">
          ${femaleCats.map(writeHtmlCheckbox).join('')}
        </div>
      </fieldset>
    </div>
  `;

  parentEl.replaceChildren(selectCatsForm);
  selectCatsForm.addEventListener('change', handleChangeSelectedCats);
}