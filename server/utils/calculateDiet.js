export const calculateDiet = (r) => {
  let co2 = 0;

  const dietBase = {
    'Vegan': 120,
    'Vegetarian': 180,
    'Eggetarian': 220,
    'Non-Vegetarian': 320,
  };
  co2 += dietBase[r.diet_type] || 0;

  const meatFrequency = {
    'Never': 0,
    '1–2 times/week': 60,
    '3–5 times/week': 120,
    'Daily': 200,
  };
  co2 += meatFrequency[r.meat_frequency] || 0;

  return co2;
};
