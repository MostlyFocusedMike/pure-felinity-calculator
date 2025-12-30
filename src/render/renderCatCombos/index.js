import { getCatsByGender, getPrimaryCat, getPrimaryGender } from "../../store";
import { calculateComboRanges } from "./calculateComboRanges";


const renderNums = (traitData) => {
  const { traitRange, traitChance, idealTraitIdx, isLockedInTrait } = traitData;

  const borderClass = (idx) => {
    if (idx !== idealTraitIdx) return '';
    return isLockedInTrait ? 'border' : 'circle-border';
  }

  return /*html*/`<tr>
    <td>
      ${traitRange.map((traitNum, idx) => {
    return `<span class=${borderClass(idx)}>${traitNum}</span>${idx === traitRange.length - 1 ? '' : ','}`;
  })
      .join('')
    }
    </td>
    <td>${traitChance}%</td>
  <tr>
  `;
}

const moonDustTraits = [11, 12, 15, 5, 13, 14, 3];

const getCatComboData = (maleCat, femaleCat, idealTraits = moonDustTraits) => {
  const combos = calculateComboRanges(maleCat, femaleCat, idealTraits);

  return {
    maleCat,
    femaleCat,
    combos,
    possibleTraits: combos.filter(combo => combo.hasTraitInRange).length,
    lockTraits: combos.filter(combo => combo.isLockedInTrait).length,
    points: Math.round(combos.reduce((a, v) => a + v.traitChance, 0)),
  };
}

const renderCatComboData = (comboData) => {
  const { maleCat, femaleCat, combos, possibleTraits, lockTraits, points } = comboData;
  return /*html*/`
    <li class="cat-combo-container">
      <h3>${maleCat.name} x ${femaleCat.name}</h3>
      <table>
        <tr>
          <th>Range</th>
          <th>Chance</th>
        </tr>
        ${combos.map(renderNums).join('')}
      </table>

      <p>Possible Traits: <b>${possibleTraits}/7</b></p>
      <p>Lock Traits: <b>${lockTraits}/7</b></p>
      <p>Points: <em>${points}/700</em></p>
    </li>
  `;
}

const attributes = ['Body Type', 'Body Size', 'Head Shape', 'Ears', 'Nose', 'Eyes', 'Eye Color'];

export default function renderCatCombos() {
  const maleCats = getCatsByGender('m', true);
  const femaleCats = getCatsByGender('f', true);
  const parentEL = document.querySelector('#cat-combo-container');

  const listOfCombosEl = document.createElement('ul');
  listOfCombosEl.id = 'cat-combos-list';
  listOfCombosEl.classList.add('horiz-list');

  const rawCombos = [];
  maleCats.forEach((maleCat) => {
    femaleCats.forEach((femaleCat) => {
      rawCombos.push(getCatComboData(maleCat, femaleCat));
    })
  });

  rawCombos.sort((comboA, comboB) => {
    const nonPrimaryGender = getPrimaryGender() === 'm' ? 'femaleCat' : 'maleCat';
    const dateSortedCatA = comboA[nonPrimaryGender].createdAt || new Date(0);
    const dateSortedCatB = comboB[nonPrimaryGender].createdAt || new Date(0);
    const catADate = new Date(dateSortedCatA).toLocaleDateString();
    const catBDate = new Date(dateSortedCatB).toLocaleDateString();

    if (catADate === catBDate) return (comboA.possibleTraits === comboB.possibleTraits)
      ? comboB.points - comboA.points
      : comboB.possibleTraits - comboA.possibleTraits

    return new Date(catADate) - new Date(catBDate);
  })

  rawCombos.forEach((comboData) => {
    listOfCombosEl.insertAdjacentHTML('beforeend', renderCatComboData(comboData));
  })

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

  parentEL.replaceChildren(primaryCatStats, listOfCombosEl);
}