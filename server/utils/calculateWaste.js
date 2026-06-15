export const calculateWaste = (r) => {
  let co2 = 0;

  if (r.waste_segregation === 'No') co2 += 40;
  if (r.composting === 'No') co2 += 30;

  const waterUsage = {
    'Low': 10,
    'Moderate': 30,
    'High': 60,
  };
  co2 += waterUsage[r.water_usage] || 0;

  return co2;
};
