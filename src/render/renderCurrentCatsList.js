import handleRemoveCat from "../events/handleRemoveCat";
import { getCats } from "../store";

const writeCatHtml = ({ name, gender, traits, id }) => {
  const [bodyType, bodySize, headShape, ears, nose, eyes, eyeColor] = traits;
  return /* html*/`
    <li class="current-cat">
      <h3>${name}</h3>
      <ul>
        <li>Gender: ${gender === 'm' ? 'Male' : 'Female'}</li>
        <li>Body type: ${bodyType}</li>
        <li>Body Size: ${bodySize}</li>
        <li>Head Shape: ${headShape}</li>
        <li>Ears: ${ears}</li>
        <li>Nose: ${nose}</li>
        <li>Eyes: ${eyes}</li>
        <li>Eye Color: ${eyeColor}</li>
      </ul>
      <button data-remove-cat-id=${id}>Remove</button>
    </li>
  `;
}

export default function renderCurrentCatsList() {
  const catsListContainer = document.querySelector('#current-cats-container');
  const cats = getCats();
  const catsListEl = document.createElement('ul');
  catsListEl.id = 'current-cats-list';
  catsListEl.innerHTML = cats.map(writeCatHtml).join('');
  catsListEl.addEventListener('click', handleRemoveCat);

  catsListContainer.replaceChildren(catsListEl);
}