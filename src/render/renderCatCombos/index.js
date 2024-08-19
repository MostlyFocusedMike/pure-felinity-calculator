import { getCatsByGender, getPrimaryCat } from "../../store";
import { calculateComboRanges } from "./calculateComboRanges";


const renderNums = (traitData) => {
  const { traitRange, traitChance, idealTraitIdx, isLockedInTrait } = traitData;

  const borderClass = (idx) => {
    if (idx !== idealTraitIdx) return '';
    return isLockedInTrait ? 'border' : 'circle-border';
  }

  return /*html*/`<tr>
    <td>
      ${
        traitRange.map((traitNum, idx) => {
          return `
            <span class=${borderClass(idx)}>${
              traitNum
            }</span>${idx === traitRange.length - 1 ? '' : ','}
          `;
        }).join('')
      }
    </td>
    <td>${traitChance}%</td>
  <tr>
  `;
}

const moonDustTraits = [11, 12, 15, 5, 13, 14, 3];

const renderCatCombo = (maleCat, femaleCat, idealTraits = moonDustTraits) => {
  const combos = calculateComboRanges(maleCat, femaleCat, idealTraits);
  return /*html*/`
    <li class="cat-combo-container">
      <h3>${maleCat.name} x ${femaleCat.name}</h3>
      <table>
        <tr>
          <th>Range</th>
          <th>Chance</th>
        </tr>
        ${ combos.map(renderNums).join('') }
      </table>

      <p>Possible Traits: <b>${combos.filter(combo => combo.hasTraitInRange).length}/7</b></p>
      <p>Lock Traits: <b>${combos.filter(combo => combo.isLockedInTrait).length}/7</b></p>
      <p>Points: <em>${Math.round(combos.reduce((a,v) => a + v.traitChance, 0))}/700</em></p>
    </li>
  `;
}

const attributes = ['Body Type', 'Body Size', 'Head Shape', 'Ears', 'Nose', 'Eyes', 'Eye Color'];

export default function renderCatCombos() {
  const maleCats = getCatsByGender('m', true);
  const femaleCats = getCatsByGender('f', true);
  const parentEL = document.querySelector('#cat-combo-container');

  const listOfCombos = document.createElement('ul');
  listOfCombos.id = 'cat-combos-list';
  listOfCombos.classList.add('horiz-list');

  maleCats.forEach((maleCat) => {
    femaleCats.forEach((femaleCat) => {
      listOfCombos.insertAdjacentHTML('beforeend', renderCatCombo(maleCat, femaleCat));
    })
  });

  const primaryCat = getPrimaryCat();
  const primaryCatStats = document.createElement('table');

  if (primaryCat) {
    primaryCatStats.id = 'primary-cat-stats';

    primaryCatStats.innerHTML = /*html*/`
      <caption>${primaryCat.name}</caption>
      <thead>
        <tr>
          ${attributes.map(attr => `<th>${attr}</th>`).join('')}
        </tr>
      </thead>
      <tbody>
        <tr>
          ${primaryCat.traits.map(val => `<td>${val}</td>`).join('')}
        </tr>
      </tbody>
    `;
  }

  parentEL.replaceChildren(primaryCatStats, listOfCombos);
}