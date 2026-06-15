import {calculateEnergy} from './calculateEnergy.js';
import {calculateTransport} from './calculateTransport.js';
import {calculateDiet} from './calculateDiet.js';
import {calculateLifestyle} from './calculateLifestyle.js';
import {calculateWaste} from './calculateWaste.js';


export const calculateTotalCo2 = (responses = {}) => {
  let total = 0;

  total += calculateEnergy(responses);
  total += calculateTransport(responses);
  total += calculateDiet(responses);
  total += calculateLifestyle(responses);
  total += calculateWaste(responses);

  return Math.round(total * 100) / 100; // kg CO2 / month
};
