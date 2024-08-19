import handleAddCat from "../events/handleAddCat";


const placeholder = `Copy this formatted text from the cat!

Body type: semi-foreign (15)
Body size: medium (13)
Head shape: rounded wedge (11)
Ears: medium size straight (6)
Nose: medium length (15)
Eyes: oval (12)
Eye color: medium grey-green`;

export default function renderAddCatForm() {
  const parentElement = document.querySelector("#add-cat-form-container")
  const addCatFormEl = document.createElement('form');
  addCatFormEl.setAttribute('aria-labelledby', 'add-cat-header');

  addCatFormEl.innerHTML = /*html*/`
    <form aria-labelledby="add-cat-header">
      <h2 id="add-cat-header">Add New Cat</h2>
      <div>
        <label for="name">Cat Name:</label>
        <input type="text" id="name" name="name" required/>
      </div>
      <fieldset>
        <legend>Gender</legend>
        <input type="radio" id="female" name="gender" value="f" required>
        <label for="female">Female</label>
        <input type="radio" id="male" name="gender" value="m">
        <label for="male">Male</label>
      </fieldset>
      <div>
        <label for="traits">Enter Traits Here</label>
        <textarea id="traits" name="traits" placeholder="${placeholder}" required></textarea>
      </div>
      <button>Save</button>
    </form>
  `;
  parentElement.append(addCatFormEl)

  addCatFormEl.addEventListener('submit', handleAddCat);
}