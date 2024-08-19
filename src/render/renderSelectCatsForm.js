import { CLEAR, SELECT } from "../constants";
import handleChangeSelectedCats from "../events/handleChangeSelectedCats";
import handleUpdateAllTestable from "../events/handleUpdateAllTestable";
import { getCatsByGender } from "../store";

const writeHtmlCheckbox = (cat) => {
  const { id, isTestable, name } = cat;
  return /*html*/`
  <div>
    <input type="checkbox" id=${id} name=${id} ${isTestable ? 'checked' : ''} />
    <label for=${id}>${name}</label>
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
        <div class="inline-centered-buttons">
          <button type="button" data-gender="m" data-action=${SELECT}>Select all</button>
          <button type="button" data-gender="m" data-action=${CLEAR}>Clear all</button>
        </div>
      </fieldset>
      <fieldset>
        <legend>Female Cats</legend>
        <div class="grid-container">
          ${femaleCats.map(writeHtmlCheckbox).join('')}
        </div>
        <div class="inline-centered-buttons">
          <button type="button" data-gender="f" data-action=${SELECT}>Select all</button>
          <button type="button" data-gender="f" data-action=${CLEAR}>Clear all</button>
        </div>
      </fieldset>
    </div>
  `;

  parentEl.replaceChildren(selectCatsForm);
  selectCatsForm.addEventListener('change', handleChangeSelectedCats);
  selectCatsForm.addEventListener('click', handleUpdateAllTestable);
}