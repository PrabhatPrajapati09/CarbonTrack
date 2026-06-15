export const calculateEnergy = (r) => {
  let co2 = 0;

  // Electricity (India avg ~0.82 kg CO2 / kWh)
  const electricity = Number(r.electricity_kwh || 0);
  co2 += electricity * 0.82;

  // AC usage (monthly estimate)
  const acImpact = {
    'Never': 0,
    'Occasionally': 80,
    'Daily': 180,
    'Almost always': 280,
  };
  co2 += acImpact[r.ac_usage] || 0;

  // Cooking fuel
  const cookingImpact = {
    'LPG': 50,
    'Electric': 25,
    'Induction + LPG': 35,
    'Biomass/Wood': 90,
  };
  co2 += cookingImpact[r.cooking_fuel] || 0;

  return co2;
};
