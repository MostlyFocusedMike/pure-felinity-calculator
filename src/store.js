const cats = [
  {
    id: 'rmhy-1723349417441',
    name: 'Marrival',
    gender: 'm',
    traits: [13, 13, 13, 3, 12, 14, 3],
    isTestable: false,
  },
  {
    id: 'abds-2834132000112',
    name: 'Hermes',
    gender: 'm',
    traits: [10, 11, 10, 5, 13, 12, 6],
    isTestable: false,
  },
  {
    id: 'wiyl-1723349429713',
    name: 'Cherise',
    gender: 'f',
    traits: [15, 12, 15, 11, 14, 12, 2],
    isTestable: true,
  },
  {
    id: 'hous-1723349428875',
    name: 'Lacey',
    gender: 'f',
    traits: [13, 12, 15, 8, 14, 14, 3],
    isTestable: false,
  },
  {
    id: 'bxhw-1723349430530',
    name: 'Betany',
    gender: 'f',
    traits: [11, 12, 14, 9, 11, 12, 3],
    isTestable: false,
  },
];

const randomId = (idLength = 4) => {
  const randomLetters = [];
  for (let i = 0; i < idLength; i++) {
    const char = String.fromCharCode(Math.floor(Math.random() * 26) + 97);
    randomLetters.push(char);
  }
  return `${randomLetters.join('')}-${Date.now()}`;
};

const setLocalStorageKey = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const getLocalStorageKey = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const getCats = (showOnlyTestable = false) => {
  const cats = getLocalStorageKey('cats') || [];

  cats.sort((a, b) => {
    const nameA = a.name.toUpperCase();
    const nameB = b.name.toUpperCase();
    return (nameA < nameB) ? -1 : (nameA > nameB) ? 1 : 0;
  });

  return showOnlyTestable ? cats.filter(cat => cat.isTestable) : cats;
};

const setCats = (cats) => {
  setLocalStorageKey('cats', cats);
};

export const addCat = (cat) => {
  const cats = getCats();
  cat.id = randomId();
  cats.push(cat)
  setCats(cats);
};

export const updateCat = (newCat) => {
  const cats = getCats();
  const catIdx = cats.findIndex((cat) => cat.id === newCat.id);
  if (catIdx < 0) return;
  cats[catIdx] = { ...cats[catIdx], ...newCat };
  setCats(cats);
};

export const updateAllCatsIsTestableByGender = (gender, isTestable) => {
  const cats = getCats();
  cats.forEach(cat => {
    if (cat.gender === gender) cat.isTestable = isTestable
  });
  setCats(cats);
};

export const setFalseTestToNonPrimaryCats = (catId, gender) => {
  const cats = getCats();
  cats.forEach(cat => {
    if (cat.id === catId) {
      cat.isTestable = true;
      return;
    }

    if (cat.gender === gender) cat.isTestable = false;
  });

  setCats(cats);
};

export const removeCat = (catId) => {
  setCats(getCats().filter(cat => cat.id !== catId));
};

export const getCatsByGender = (gender, showOnlyTestable = false) => {
  return getCats(showOnlyTestable).filter(cat => cat.gender === gender)
};

const GENDER_KEY = 'catCalculator:primaryGender';

export const getPrimaryGender = () => {
  return getLocalStorageKey(GENDER_KEY) || 'm';
};

export const setPrimaryGender = (gender) => {
  setLocalStorageKey(GENDER_KEY, gender);
};

export const getPrimaryCat = () => {
  const primaryGender = getPrimaryGender();
  const cats = getCatsByGender(primaryGender);

  return cats.find(cat => cat.isTestable);
};

export const setPrimaryCatDefault = () => {
  const primaryGender = getPrimaryGender();
  const cats = getCatsByGender(primaryGender);

  const newPrimaryCat = { ...cats[0], isTestable: true };
  updateCat(newPrimaryCat);
};
