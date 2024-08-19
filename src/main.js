import renderAddCatForm from './render/renderAddCatForm';
import renderCatCombos from './render/renderCatCombos';
import renderCurrentCatsList from './render/renderCurrentCatsList';
import renderPrimaryGenderForm from './render/renderPrimaryGenderForm';
import renderSelectCatsForm from './render/renderSelectCatsForm';
import './style.css'


const renderInit = () => {
  document.querySelector('#app').innerHTML = /*html*/`
    <main>
      <h1>Cat Calculator</h1>
      <div id="add-cat-form-container"></div>
      <section aria-labelledby="current-cats-heading">
        <h2 id="current-cats-heading">Current Cats</h2>
        <div id="current-cats-container"></div>
      </section>
      <div id="primary-gender-form-container"></div>
      <div id="select-cats-form-container"></div>
      <section aria-labelledby="combo-heading">
        <h2 id="combo-heading">Combinations</h2>
        <div id="primary-cat-stats-container"></div>
        <div id="cat-combo-container"></div>
      </section>
    </main>
  `;
}

const init = () => {
  renderInit();

  renderAddCatForm();
  renderCurrentCatsList();
  renderSelectCatsForm();
  renderCatCombos();
  renderPrimaryGenderForm();
}

init();
