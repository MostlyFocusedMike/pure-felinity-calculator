import { CLEAR, SELECT } from "../constants";
import handleChangeSelectedCats from "../events/handleChangeSelectedCats";
import handleUpdateAllTestable from "../events/handleUpdateAllTestable";
import { getCatsByGender, getPrimaryGender } from "../store";

const writeHtmlCheckbox = (cat, isPrimary) => {
  const { id, isTestable, name, gender } = cat;
  return /*html*/`
  <div>
    <input type=${isPrimary ? 'radio' : 'checkbox'} id=${id} name=${gender} ${isTestable ? 'checked' : ''} />
    <label for=${id}>${name}</label>
  </div>
  `;
};

const writeHtmlFieldSet = (gender, isPrimary) => {
  const buttons = /*html*/`
    <div class="inline-centered-buttons">
      <button type="button" data-gender=${gender} data-action=${SELECT}>Select all</button>
      <button type="button" data-gender=${gender} data-action=${CLEAR}>Clear all</button>
    </div>
  `
  return /*html*/`
    <fieldset>
      <legend>${gender === 'm' ? 'Male' : 'Female'} Cats</legend>
      <div class="grid-container">
        ${getCatsByGender(gender).map((cat) => writeHtmlCheckbox(cat, isPrimary)).join('')}
      </div>
      ${!isPrimary ? buttons : ''}
    </fieldset>
  `;
}

export default function renderSelectCatsForm() {
  const parentEl = document.querySelector('#select-cats-form-container')

  const selectCatsForm = document.createElement('form');
  selectCatsForm.setAttribute('aria-labelledby', 'select-cats-header')
  selectCatsForm.id ="select-cats-form";
  const primaryGender = getPrimaryGender();

  selectCatsForm.innerHTML = /*html*/`
    <h2 id="select-cats-header">Select cats</h2>
    <div id="cat-options">
      ${writeHtmlFieldSet('m', primaryGender === 'm')}
      ${writeHtmlFieldSet('f', primaryGender === 'f')}
    </div>
  `;

  parentEl.replaceChildren(selectCatsForm);
  selectCatsForm.addEventListener('change', handleChangeSelectedCats);
  selectCatsForm.addEventListener('click', handleUpdateAllTestable);
}