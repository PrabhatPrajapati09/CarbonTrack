import Activity from '../models/Activity.js';
import { calculateTotalCo2 } from '../utils/carbonCalculator.js';
import { calculateDiet } from '../utils/calculateDiet.js';
import { calculateLifestyle } from '../utils/calculateLifestyle.js';
import { calculateTransport } from '../utils/calculateTransport.js';
import { calculateEnergy } from '../utils/calculateEnergy.js';
import { calculateWaste } from '../utils/calculateWaste.js';



// @desc    Save survey results and total CO2
// @route   POST /api/activities
// @access  Private
// export const saveSurvey = async (req, res) => {
//   try {
//     const { responses } = req.body;

//     if ( !responses) {
//       return res.status(400).json({ message: 'Missing survey data' });
//     }

//     const activity = await Activity.create({
//       user: req.user._id, // Set by authMiddleware
//       responses,
//     });

//     res.status(201).json({ message: 'Activity logged successfully', activity });
//   } catch (error) {
//     res.status(500).json({ message: 'Server error', error: error.message });
//   }
// };

// export const saveSurvey = async (req, res) => {
//   try {
//     const { responses } = req.body;

//     if (!responses) {
//       return res.status(400).json({ message: 'Missing survey responses' });
//     }

//     // ✅ Backend-owned calculation
//     const totalCo2 = calculateTotalCo2(responses);

//     const activity = await Activity.create({
//       user: req.user._id,
//       totalCo2,
//       responses,
//     });

//     res.status(201).json({
//       message: 'Activity logged successfully',
//       activity,
//     });
//   } catch (error) {
//     res.status(500).json({ message: 'Server error', error: error.message });
//   }
// };

// export const saveSurvey = async (req, res) => {
//   try {

//     const { responses } = req.body;

//     if (!responses || typeof responses !== 'object') {
//       return res.status(400).json({ message: 'Invalid responses data' });
//     }

//     const totalCo2 = calculateTotalCo2(responses);

//     console.log('TOTAL CO2:', totalCo2);

//     if (typeof totalCo2 !== 'number' || Number.isNaN(totalCo2)) {
//       throw new Error('Carbon calculation returned invalid value');
//     }

//     const activity = await Activity.create({
//       user: req.user._id,
//       totalCo2,
//       responses,
//     });

//     return res.status(201).json({
//       message: 'Activity logged successfully',
//       activity,
//     });
//   } catch (error) {
//     console.error('SAVE SURVEY CRASH:', error);
//     return res.status(500).json({
//       message: 'Server error while saving activity',
//       error: error.message,
//     });
//   }
// };

export const saveSurvey = async (req, res) => {
  try {
    const { responses } = req.body;

    // ❌ Validation
    if (!responses || typeof responses !== 'object') {
      return res.status(400).json({ message: 'Invalid responses data' });
    }

    // ✅ Total CO2
    const totalCo2 = calculateTotalCo2(responses);

    if (typeof totalCo2 !== 'number' || Number.isNaN(totalCo2)) {
      throw new Error('Invalid CO2 calculation');
    }

    // ✅ Category breakdown (IMPORTANT for history)
    const categoryBreakdown = {
      energy: calculateEnergy(responses),
      transport: calculateTransport(responses),
      diet: calculateDiet(responses),
      lifestyle: calculateLifestyle(responses),
      waste: calculateWaste(responses),
    };

    // ✅ Green Score (simple but effective)
    const greenScore = Math.max(
      0,
      Math.min(100, Math.round(100 - totalCo2 / 10))
    );

    // ✅ Save to DB
    const activity = await Activity.create({
      user: req.user._id,
      totalCo2,
      categoryBreakdown,
      greenScore,
      responses,
    });

    return res.status(201).json({
      message: 'Activity logged successfully',
      activity,
    });

  } catch (error) {
    console.error('SAVE SURVEY ERROR:', error);

    return res.status(500).json({
      message: 'Server error while saving activity',
      error: error.message,
    });
  }
};


// @desc    Get user's activity history
// @route   GET /api/activities
// @access  Private
export const getActivities = async (req, res) => {
  try {
    const activities = await Activity.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getActivityHistory = async (req, res) => {
  try {
    const activities = await Activity.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch history' });
  }
};