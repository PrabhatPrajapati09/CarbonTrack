export const calculateLifestyle = (r) => {
  let co2 = 0;

  const clothing = {
    'Rarely (1–2/year)': 20,
    'Occasionally': 50,
    'Frequently (monthly)': 100,
  };
  co2 += clothing[r.clothing_purchase_frequency] || 0;

  const onlineOrders = {
    'Rarely': 10,
    'Monthly': 30,
    'Weekly': 70,
    'Multiple times/week': 120,
  };
  co2 += onlineOrders[r.online_orders] || 0;

  const screenTime = {
    '<2': 10,
    '2–5': 25,
    '5–8': 50,
    '8+': 80,
  };
  co2 += screenTime[r.screen_time] || 0;

  return co2;
};
