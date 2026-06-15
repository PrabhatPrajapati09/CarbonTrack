export const calculateTransport = (r) => {
  let co2 = 0;

  // Daily commute (monthly = ×30)
  const distance = Number(r.daily_distance_km || 0);
  const commuteFactor = {
    'Walk': 0,
    'Bicycle': 0,
    'Public Transport': 0.05,
    'Two-wheeler': 0.08,
    'Car': 0.21,
    'Work from home': 0,
  };
  co2 += distance * 30 * (commuteFactor[r.commute_mode] || 0);

  // Flights (annual → monthly)
  const flightCount = {
    '0': 0,
    '1–2': 250,
    '3–5': 600,
    '6+': 1200,
  };
  const flightTypeMultiplier = {
    'Short-haul (<3 hrs)': 1,
    'Long-haul (>3 hrs)': 1.8,
    'Not applicable': 0,
  };

  co2 +=
    ((flightCount[r.flights_per_year] || 0) *
      (flightTypeMultiplier[r.flight_type] || 0)) /
    12;

  return co2;
};
