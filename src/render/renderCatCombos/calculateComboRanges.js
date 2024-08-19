export const calculateComboRanges = (maleCat, femaleCat, idealTraits) => {
  const result = maleCat.traits.map((traitNumMale, idx) => {
    const traitNumFemale = femaleCat.traits[idx];
    const idealTraitNum = idealTraits[idx];
    const max = Math.max(traitNumMale, traitNumFemale)
    const min = Math.min(traitNumMale, traitNumFemale)

    const traitRange = Array(1 + max - min).fill(0).map((_, i) => i + min)

    const hasTraitInRange = max >= idealTraitNum && idealTraitNum >= min;
    const traitChance = hasTraitInRange ? (Math.round(1 / traitRange.length * 100)) : 0;
    const isLockedInTrait = traitChance === 100;
    const idealTraitIdx = traitRange.findIndex((num) => num === idealTraitNum);

    return {
      idealTraitIdx,
      idealTraitNum,
      hasTraitInRange,
      isLockedInTrait,
      traitChance,
      traitRange,
    };
  })
  return result;
}
