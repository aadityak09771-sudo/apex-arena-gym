import React, { useState, useEffect } from 'react';
import { Scale, Target, Flame, Dumbbell, Apple, LogOut, Plus, Trash2, CheckCircle2, Sliders, Search, GlassWater, Sparkles } from 'lucide-react';

// Expanded Fitness Food Database (Per 100g)
const foodDatabase = {
  chicken_breast: { name: 'Chicken Breast (Boneless)', protein: 31, carbs: 0, fat: 3.6, calories: 165, calcium: 15, iron: 1.0, potassium: 256 },
  oats: { name: 'Oats / Oatmeal', protein: 13, carbs: 68, fat: 6.9, calories: 389, calcium: 54, iron: 4.7, potassium: 429 },
  paneer: { name: 'Paneer (Cottage Cheese)', protein: 18, carbs: 3.2, fat: 20, calories: 265, calcium: 480, iron: 0.2, potassium: 120 },
  white_rice: { name: 'White Rice (Cooked)', protein: 2.7, carbs: 28, fat: 0.3, calories: 130, calcium: 10, iron: 1.2, potassium: 35 },
  brown_rice: { name: 'Brown Rice (Cooked)', protein: 3.5, carbs: 32, fat: 0.8, calories: 150, calcium: 12, iron: 1.5, potassium: 50 },
  whole_egg: { name: 'Whole Egg (2 Eggs ~100g)', protein: 12.6, carbs: 0.7, fat: 9.5, calories: 143, calcium: 56, iron: 1.7, potassium: 138 },
  egg_white: { name: 'Egg Whites (3 Whites ~100g)', protein: 10.9, carbs: 0.7, fat: 0.2, calories: 52, calcium: 7, iron: 0.1, potassium: 163 },
  roti: { name: 'Whole Wheat Roti (Chapati)', protein: 10, carbs: 60, fat: 1.5, calories: 300, calcium: 50, iron: 4.0, potassium: 250 },
  dal: { name: 'Yellow Dal (Cooked)', protein: 6, carbs: 20, fat: 0.8, calories: 116, calcium: 20, iron: 1.4, potassium: 180 },
  soya_chunks: { name: 'Soya Chunks (Dry)', protein: 52, carbs: 33, fat: 0.5, calories: 345, calcium: 350, iron: 20, potassium: 1450 },
  whey_protein: { name: 'Whey Protein Powder (1 Scoop)', protein: 76, carbs: 8, fat: 4, calories: 372, calcium: 300, iron: 0.5, potassium: 150 },
  banana: { name: 'Banana (1 Medium)', protein: 1.1, carbs: 23, fat: 0.3, calories: 89, calcium: 5, iron: 0.3, potassium: 358 },
  apple: { name: 'Apple (1 Medium)', protein: 0.3, carbs: 14, fat: 0.2, calories: 52, calcium: 6, iron: 0.1, potassium: 107 },
  almonds: { name: 'Almonds (Raw)', protein: 21, carbs: 22, fat: 49, calories: 579, calcium: 269, iron: 3.7, potassium: 733 },
  broccoli: { name: 'Broccoli (Boiled)', protein: 2.5, carbs: 6, fat: 0.4, calories: 35, calcium: 40, iron: 0.7, potassium: 293 },
  salmon: { name: 'Salmon Fillet', protein: 22, carbs: 0, fat: 13, calories: 206, calcium: 12, iron: 0.8, potassium: 363 },
  peanut_butter: { name: 'Peanut Butter (Smooth)', protein: 25, carbs: 20, fat: 50, calories: 588, calcium: 43, iron: 1.9, potassium: 649 },
  potato: { name: 'Sweet Potato (Boiled)', protein: 1.6, carbs: 20, fat: 0.1, calories: 86, calcium: 30, iron: 0.6, potassium: 337 },
  greek_yogurt: { name: 'Greek Yogurt (Plain)', protein: 10, carbs: 3.6, fat: 0.4, calories: 59, calcium: 110, iron: 0.1, potassium: 141 }
};

// Exercise database
const exercisesDb = {
  gym: {
    1: ['Bench Press (4 sets x 8 reps)', 'Incline Dumbbell Fly (3 sets x 12 reps)', 'Tricep Overhead Extension (3 sets x 15 reps)', 'Cable Chest Crossover (3 sets x 12 reps)'],
    2: ['Lat Pulldowns (4 sets x 10 reps)', 'Seated Dumbbell Row (3 sets x 12 reps)', 'Preacher Barbell Bicep Curl (3 sets x 12 reps)', 'Facepulls (3 sets x 15 reps)'],
    3: ['Barbell Back Squat (4 sets x 8 reps)', 'Leg Extensions (3 sets x 15 reps)', 'Seated Hamstring Curls (3 sets x 12 reps)', 'Calf Raises (4 sets x 20 reps)'],
    4: ['Dumbbell Shoulder Press (4 sets x 10 reps)', 'Lateral Dumbbell Raises (4 sets x 15 reps)', 'Hanging Knee Raises (3 sets x 20 reps)', 'Plank (3 sets x 1 min)'],
    5: ['Leg Press (4 sets x 10 reps)', 'Romania Deadlift (3 sets x 8 reps)', 'Tricep Rope Pushdowns (3 sets x 12 reps)', 'Hammer Curls (3 sets x 12 reps)'],
    6: ['Treadmill HIIT Run (20 mins)', 'Elliptical Steady Cardio (15 mins)', 'Decline Sit-ups (3 sets x 25 reps)', 'Stretches'],
    7: ['Active Rest / Light Walking (30 mins)', 'Full Body Mobility Routine', 'Yogic Breathing / Meditation']
  },
  home: {
    1: ['Standard Push-ups (4 sets x 15 reps)', 'Incline Chairs Push-ups (3 sets x 12 reps)', 'Bench/Bed Dips (3 sets x 15 reps)', 'Shadow Boxing (5 mins)'],
    2: ['Resistance Band Rows (4 sets x 15 reps)', 'Broomstick Reverse Pulldowns (3 sets x 20 reps)', 'Resistance Band Bicep Curls (3 sets x 15 reps)', 'Towel Door Pulls'],
    3: ['Bodyweight Air Squats (4 sets x 20 reps)', 'Jump Squats (3 sets x 15 reps)', 'Walking Lunges (3 sets x 12 reps/leg)', 'Calf Raises on Steps'],
    4: ['Pike Push-ups (Shoulders) (3 sets x 10 reps)', 'Plank to Push-up (3 sets x 12 reps)', 'Crunches (3 sets x 25 reps)', 'Bicycle Crunches (3 sets x 20 reps)'],
    5: ['Bulgarian Split Squats (3 sets x 12 reps/leg)', 'Single Leg Glute Bridges (3 sets x 15 reps)', 'Diamond Pushups (3 sets x 10 reps)', 'Lying Leg Raises'],
    6: ['Jumping Jacks (4 sets x 1 min)', 'Mountain Climbers (3 sets x 45 secs)', 'Burpees (3 sets x 10 reps)', 'Plank Hold (3 sets x 1 min)'],
    7: ['Light Stretching Flow (20 mins)', 'Sun Salutations (Yoga) (5 rounds)', 'Rest']
  }
};

export default function Dashboard({ user, onLogout, onUpdateUser }) {
  const [activeTab, setActiveTab] = useState('overview');
  
  // Weight tracking states
  const [currentWeight, setCurrentWeight] = useState(user.currentWeight || 75);
  const [goalWeight, setGoalWeight] = useState(user.goalWeight || 70);
  
  // Custom target macros (BMR calculator values)
  const [fitGoal, setFitGoal] = useState(user.fitGoal || 'fat_loss');
  const [activityLevel, setActivityLevel] = useState(user.activityLevel || 'moderate');
  const [targetCalories, setTargetCalories] = useState(user.targetCalories || 2000);
  const [targetProtein, setTargetProtein] = useState(user.targetProtein || 130);
  const [targetCarbs, setTargetCarbs] = useState(user.targetCarbs || 200);
  const [targetFat, setTargetFat] = useState(user.targetFat || 65);

  // Daily logs
  const [loggedFoods, setLoggedFoods] = useState(user.loggedMacros || []);
  const [waterLogged, setWaterLogged] = useState(user.waterLogged || 0); // in ml

  // Custom manual entry inputs
  const [foodName, setFoodName] = useState('');
  const [carbs, setCarbs] = useState('');
  const [protein, setProtein] = useState('');
  const [fat, setFat] = useState('');
  const [calories, setCalories] = useState('');

  // Autocomplete search states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFoodKey, setSelectedFoodKey] = useState('chicken_breast');
  const [foodWeightGrams, setFoodWeightGrams] = useState(100);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState([]);

  // Workout splits
  const [activeWorkoutDay, setActiveWorkoutDay] = useState(1);
  const [workoutType, setWorkoutType] = useState('gym'); // 'gym' or 'home'
  const [completedWorkouts, setCompletedWorkouts] = useState(user.completedWorkouts || {});

  // Meal advisor splits
  const [activeMealDay, setActiveMealDay] = useState(1);
  const [mealBudgetPreference, setMealBudgetPreference] = useState('cheap'); // 'cheap' or 'expensive'

  // Sync state values on user update
  useEffect(() => {
    setCurrentWeight(user.currentWeight);
    setGoalWeight(user.goalWeight);
    setLoggedFoods(user.loggedMacros || []);
    setWaterLogged(user.waterLogged || 0);
    setCompletedWorkouts(user.completedWorkouts || {});
    
    if (user.fitGoal) setFitGoal(user.fitGoal);
    if (user.activityLevel) setActivityLevel(user.activityLevel);
    if (user.targetCalories) setTargetCalories(user.targetCalories);
    if (user.targetProtein) setTargetProtein(user.targetProtein);
    if (user.targetCarbs) setTargetCarbs(user.targetCarbs);
    if (user.targetFat) setTargetFat(user.targetFat);
  }, [user]);

  // Recalculate BMR target budgets reactively
  useEffect(() => {
    const bmr = 24 * currentWeight;
    let activityMultiplier = 1.4; // moderate
    if (activityLevel === 'sedentary') activityMultiplier = 1.2;
    if (activityLevel === 'active') activityMultiplier = 1.65;

    const tdee = bmr * activityMultiplier;
    let computedCal = Math.round(tdee);
    
    if (fitGoal === 'fat_loss') computedCal -= 450;
    if (fitGoal === 'muscle_gain') computedCal += 350;

    // Standard high-protein ratios for fitness enthusiasts
    const computedProtein = Math.round(2.0 * currentWeight); // 2g per kg
    const computedFat = Math.round(0.85 * currentWeight); // 0.85g per kg
    const proteinCal = computedProtein * 4;
    const fatCal = computedFat * 9;
    const computedCarbs = Math.round((computedCal - proteinCal - fatCal) / 4);

    setTargetCalories(Math.max(1200, computedCal));
    setTargetProtein(Math.max(50, computedProtein));
    setTargetCarbs(Math.max(80, computedCarbs));
    setTargetFat(Math.max(30, computedFat));
  }, [currentWeight, fitGoal, activityLevel]);

  // Save BMR configuration changes
  const handleSaveBMR = (e) => {
    e.preventDefault();
    const updatedUser = {
      ...user,
      fitGoal,
      activityLevel,
      targetCalories,
      targetProtein,
      targetCarbs,
      targetFat
    };
    onUpdateUser(updatedUser);
    alert('Calorie targets updated successfully based on your goal!');
  };

  // Search input typing handler
  const handleSearchChange = (val) => {
    setSearchQuery(val);
    if (val.trim().length > 0) {
      const filtered = Object.keys(foodDatabase).filter(key => 
        foodDatabase[key].name.toLowerCase().includes(val.toLowerCase())
      ).map(key => ({ key, ...foodDatabase[key] }));
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  // Select search autocomplete item
  const handleSelectSuggestion = (key) => {
    setSelectedFoodKey(key);
    setSearchQuery(foodDatabase[key].name);
    setShowSuggestions(false);
  };

  // Handle Weight Update
  const handleWeightUpdate = (e) => {
    e.preventDefault();
    const updatedWeight = parseFloat(currentWeight);
    const updatedGoal = parseFloat(goalWeight);
    
    const updatedUser = {
      ...user,
      currentWeight: updatedWeight,
      goalWeight: updatedGoal,
      history: [...(user.history || []), { date: new Date().toLocaleDateString(), weight: updatedWeight }]
    };
    onUpdateUser(updatedUser);
    alert('Weight goals updated!');
  };

  // Add Logged Food (Manual)
  const handleAddFoodManual = (e) => {
    e.preventDefault();
    if (!foodName || !carbs || !protein || !fat || !calories) return;

    const newFood = {
      id: Date.now(),
      name: foodName,
      carbs: parseFloat(carbs),
      protein: parseFloat(protein),
      fat: parseFloat(fat),
      calories: parseFloat(calories),
      calcium: 0,
      iron: 0,
      potassium: 0,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    saveFoodToLog(newFood);
    setFoodName('');
    setCarbs('');
    setProtein('');
    setFat('');
    setCalories('');
  };

  // Add Logged Food (Weight-based Customizer)
  const handleAddFoodCustomizer = () => {
    const foodTemplate = foodDatabase[selectedFoodKey];
    if (!foodTemplate) return;

    const multiplier = foodWeightGrams / 100;
    
    const newFood = {
      id: Date.now(),
      name: `${foodTemplate.name} (${foodWeightGrams}g)`,
      carbs: parseFloat((foodTemplate.carbs * multiplier).toFixed(1)),
      protein: parseFloat((foodTemplate.protein * multiplier).toFixed(1)),
      fat: parseFloat((foodTemplate.fat * multiplier).toFixed(1)),
      calories: Math.round(foodTemplate.calories * multiplier),
      calcium: Math.round(foodTemplate.calcium * multiplier),
      iron: parseFloat((foodTemplate.iron * multiplier).toFixed(2)),
      potassium: Math.round(foodTemplate.potassium * multiplier),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    saveFoodToLog(newFood);
  };

  const saveFoodToLog = (foodItem) => {
    const updatedFoods = [...loggedFoods, foodItem];
    setLoggedFoods(updatedFoods);
    const updatedUser = { ...user, loggedMacros: updatedFoods };
    onUpdateUser(updatedUser);
  };

  // Delete Logged Food
  const handleDeleteFood = (id) => {
    const updatedFoods = loggedFoods.filter(f => f.id !== id);
    setLoggedFoods(updatedFoods);
    const updatedUser = { ...user, loggedMacros: updatedFoods };
    onUpdateUser(updatedUser);
  };

  // Log water cup (250ml)
  const handleToggleWaterCup = (index) => {
    let newWater;
    const targetMl = (index + 1) * 250;
    
    if (waterLogged >= targetMl) {
      newWater = targetMl - 250;
    } else {
      newWater = targetMl;
    }
    
    setWaterLogged(newWater);
    const updatedUser = { ...user, waterLogged: newWater };
    onUpdateUser(updatedUser);
  };

  // Toggle Exercise completion
  const handleToggleExercise = (day, type, exerciseIndex) => {
    const key = `day${day}_${type}`;
    const currentCompleted = completedWorkouts[key] || [];
    
    let updatedCompleted;
    if (currentCompleted.includes(exerciseIndex)) {
      updatedCompleted = currentCompleted.filter(idx => idx !== exerciseIndex);
    } else {
      updatedCompleted = [...currentCompleted, exerciseIndex];
    }

    const updatedWorkouts = {
      ...completedWorkouts,
      [key]: updatedCompleted
    };

    setCompletedWorkouts(updatedWorkouts);
    const updatedUser = { ...user, completedWorkouts: updatedWorkouts };
    onUpdateUser(updatedUser);
  };

  // Total macro values sum
  const totalCarbs = loggedFoods.reduce((acc, f) => acc + f.carbs, 0);
  const totalProtein = loggedFoods.reduce((acc, f) => acc + f.protein, 0);
  const totalFat = loggedFoods.reduce((acc, f) => acc + f.fat, 0);
  const totalCalories = loggedFoods.reduce((acc, f) => acc + f.calories, 0);

  // Total minerals sum
  const totalCalcium = loggedFoods.reduce((acc, f) => acc + (f.calcium || 0), 0);
  const totalIron = loggedFoods.reduce((acc, f) => acc + (f.iron || 0), 0);
  const totalPotassium = loggedFoods.reduce((acc, f) => acc + (f.potassium || 0), 0);

  // Estimated stats for active customizer food
  const activeFood = foodDatabase[selectedFoodKey];
  const customizerMultiplier = foodWeightGrams / 100;
  const calcProtein = activeFood ? (activeFood.protein * customizerMultiplier).toFixed(1) : 0;
  const calcCarbs = activeFood ? (activeFood.carbs * customizerMultiplier).toFixed(1) : 0;
  const calcFat = activeFood ? (activeFood.fat * customizerMultiplier).toFixed(1) : 0;
  const calcCalories = activeFood ? Math.round(activeFood.calories * customizerMultiplier) : 0;
  const calcCalcium = activeFood ? Math.round(activeFood.calcium * customizerMultiplier) : 0;
  const calcIron = activeFood ? (activeFood.iron * customizerMultiplier).toFixed(2) : 0;
  const calcPotassium = activeFood ? Math.round(activeFood.potassium * customizerMultiplier) : 0;

  // Exercise splits
  const currentDayExercises = exercisesDb[workoutType][activeWorkoutDay] || [];
  const exerciseStatusKey = `day${activeWorkoutDay}_${workoutType}`;
  const dayCompletedCount = (completedWorkouts[exerciseStatusKey] || []).length;
  const dayTotalCount = currentDayExercises.length;
  const workoutProgressPercent = dayTotalCount > 0 ? Math.round((dayCompletedCount / dayTotalCount) * 100) : 0;

  // Cheap/Expensive Meals split
  const mealsDb = {
    1: {
      cheap: {
        breakfast: { name: 'Oats with Milk & Banana', macros: 'P: 12g | C: 54g | F: 6g | Cal: 320', cost: '₹20' },
        lunch: { name: 'Soya Chunks Curry + 3 Roti + Cucumber', macros: 'P: 28g | C: 62g | F: 8g | Cal: 440', cost: '₹30' },
        dinner: { name: 'Boiled Dal Fry + Brown Rice + Salad', macros: 'P: 18g | C: 70g | F: 5g | Cal: 400', cost: '₹25' },
        snack: { name: '3 Boiled Egg Whites + Roasted Chana', macros: 'P: 18g | C: 22g | F: 2g | Cal: 180', cost: '₹20' }
      },
      expensive: {
        breakfast: { name: 'Whey Shake + Avocado Toast', macros: 'P: 32g | C: 32g | F: 16g | Cal: 400', cost: '₹140' },
        lunch: { name: 'Grilled Chicken Breast + Quinoa Salad + Broccoli', macros: 'P: 42g | C: 30g | F: 8g | Cal: 360', cost: '₹250' },
        dinner: { name: 'Baked Salmon Fillet + Brown Rice + Asparagus', macros: 'P: 36g | C: 45g | F: 12g | Cal: 430', cost: '₹350' },
        snack: { name: 'Greek Yogurt + Blueberries & Chia Seeds', macros: 'P: 15g | C: 18g | F: 5g | Cal: 177', cost: '₹110' }
      }
    },
    2: {
      cheap: {
        breakfast: { name: 'Peanut Butter Toast (2 slices) + Tea', macros: 'P: 10g | C: 32g | F: 14g | Cal: 290', cost: '₹15' },
        lunch: { name: 'Paneer Bhurji (100g) + 2 Roti', macros: 'P: 22g | C: 40g | F: 20g | Cal: 430', cost: '₹45' },
        dinner: { name: 'Black Chana Salad + Boiled Potato', macros: 'P: 15g | C: 50g | F: 4g | Cal: 300', cost: '₹25' },
        snack: { name: '100g Curd + 1 Apple', macros: 'P: 5g | C: 24g | F: 3g | Cal: 140', cost: '₹20' }
      },
      expensive: {
        breakfast: { name: 'Smoked Salmon Egg Scramble (3 eggs)', macros: 'P: 28g | C: 4g | F: 22g | Cal: 330', cost: '₹290' },
        lunch: { name: 'Tofu Stir-fry with Cashews', macros: 'P: 20g | C: 60g | F: 14g | Cal: 450', cost: '₹180' },
        dinner: { name: 'Lean Roast Beef Steak + Sweet Potato', macros: 'P: 45g | C: 35g | F: 15g | Cal: 455', cost: '₹400' },
        snack: { name: 'Protein Bar + Handful Almonds', macros: 'P: 25g | C: 20g | F: 12g | Cal: 290', cost: '₹150' }
      }
    },
    3: {
      cheap: {
        breakfast: { name: '3 Whole Eggs Scramble + Tea', macros: 'P: 18g | C: 2g | F: 15g | Cal: 220', cost: '₹25' },
        lunch: { name: 'Egg Rice (2 eggs) + Onion Rings', macros: 'P: 16g | C: 55g | F: 10g | Cal: 375', cost: '₹30' },
        dinner: { name: 'Mix Veg Khichdi + Curd', macros: 'P: 14g | C: 60g | F: 6g | Cal: 350', cost: '₹25' },
        snack: { name: 'Sprouted Moong Salad', macros: 'P: 10g | C: 28g | F: 1g | Cal: 160', cost: '₹15' }
      },
      expensive: {
        breakfast: { name: 'Protein Pancakes with Maple Syrup', macros: 'P: 30g | C: 45g | F: 6g | Cal: 350', cost: '₹160' },
        lunch: { name: 'Grilled Sea Bass + Sauteed Mushrooms', macros: 'P: 38g | C: 12g | F: 14g | Cal: 320', cost: '₹380' },
        dinner: { name: 'Teriyaki Chicken + Jasmine Rice + Pok Choy', macros: 'P: 40g | C: 50g | F: 8g | Cal: 430', cost: '₹280' },
        snack: { name: 'Walnuts & Dried Cranberries Cup', macros: 'P: 5g | C: 22g | F: 18g | Cal: 270', cost: '₹130' }
      }
    },
    4: {
      cheap: {
        breakfast: { name: 'Double Roti Toast + 2 Boiled Eggs', macros: 'P: 15g | C: 26g | F: 10g | Cal: 250', cost: '₹20' },
        lunch: { name: 'Dal Tadka + Jeera Rice + Papad', macros: 'P: 14g | C: 65g | F: 6g | Cal: 370', cost: '₹20' },
        dinner: { name: 'Soya Chunk Pulav + Onion Raita', macros: 'P: 24g | C: 60g | F: 7g | Cal: 400', cost: '₹30' },
        snack: { name: 'Roasted Peanuts (30g)', macros: 'P: 7g | C: 6g | F: 14g | Cal: 170', cost: '₹10' }
      },
      expensive: {
        breakfast: { name: 'Açai Bowl with Granola & Whey', macros: 'P: 26g | C: 48g | F: 10g | Cal: 385', cost: '₹220' },
        lunch: { name: 'Shredded Turkey Wrap + Spinach Salad', macros: 'P: 35g | C: 28g | F: 11g | Cal: 350', cost: '₹240' },
        dinner: { name: 'Shrimp Pasta with Garlic Olive Oil', macros: 'P: 32g | C: 52g | F: 15g | Cal: 470', cost: '₹390' },
        snack: { name: 'Cottage Cheese + Mixed Berries', macros: 'P: 18g | C: 15g | F: 8g | Cal: 200', cost: '₹140' }
      }
    },
    5: {
      cheap: {
        breakfast: { name: 'Spiced Poha with Peanuts', macros: 'P: 8g | C: 42g | F: 9g | Cal: 280', cost: '₹15' },
        lunch: { name: 'Rajma Curry (Red Kidney Beans) + Rice', macros: 'P: 16g | C: 68g | F: 5g | Cal: 380', cost: '₹25' },
        dinner: { name: 'Paneer Wrap (made with Whole Wheat)', macros: 'P: 18g | C: 35g | F: 14g | Cal: 340', cost: '₹40' },
        snack: { name: 'Banana Shake (No Sugar)', macros: 'P: 6g | C: 34g | F: 5g | Cal: 210', cost: '₹20' }
      },
      expensive: {
        breakfast: { name: 'Oatmeal with Blueberries, Whey & Almond Butter', macros: 'P: 35g | C: 40g | F: 14g | Cal: 420', cost: '₹180' },
        lunch: { name: 'Premium Grilled Steak + Roast Potato', macros: 'P: 42g | C: 28g | F: 16g | Cal: 425', cost: '₹420' },
        dinner: { name: 'Grilled Sea Bass + Sweet Potato Mash', macros: 'P: 36g | C: 32g | F: 10g | Cal: 360', cost: '₹360' },
        snack: { name: 'Pumpkin Seeds + Sugar-free Green Tea', macros: 'P: 9g | C: 5g | F: 13g | Cal: 170', cost: '₹90' }
      }
    },
    6: {
      cheap: {
        breakfast: { name: 'Besan Chilla (Chickpea Pancakes)', macros: 'P: 12g | C: 35g | F: 6g | Cal: 240', cost: '₹15' },
        lunch: { name: 'Curd Rice + Boiled Eggs (2)', macros: 'P: 18g | C: 45g | F: 12g | Cal: 360', cost: '₹25' },
        dinner: { name: 'Alu Palak + 3 Roti + Curd', macros: 'P: 14g | C: 52g | F: 9g | Cal: 345', cost: '₹25' },
        snack: { name: 'Spiced Bengal Gram Soup', macros: 'P: 8g | C: 20g | F: 2g | Cal: 130', cost: '₹15' }
      },
      expensive: {
        breakfast: { name: 'Eggs Benedict with Smoked Ham', macros: 'P: 24g | C: 18g | F: 22g | Cal: 366', cost: '₹260' },
        lunch: { name: 'Chicken breast Quesadilla with Salsa', macros: 'P: 38g | C: 32g | F: 15g | Cal: 415', cost: '₹240' },
        dinner: { name: 'Seared Tuna Steak + Quinoa Stir-fry', macros: 'P: 40g | C: 38g | F: 12g | Cal: 420', cost: '₹390' },
        snack: { name: 'Dark Chocolate (85%) + Pistachios', macros: 'P: 6g | C: 12g | F: 20g | Cal: 250', cost: '₹180' }
      }
    },
    7: {
      cheap: {
        breakfast: { name: 'Rava Upma with Peas', macros: 'P: 6g | C: 38g | F: 5g | Cal: 220', cost: '₹15' },
        lunch: { name: 'Kadhi Chawal + Potato Fry', macros: 'P: 10g | C: 64g | F: 10g | Cal: 385', cost: '₹20' },
        dinner: { name: 'Khichdi with Ghee + Mix Pickle', macros: 'P: 12g | C: 58g | F: 8g | Cal: 350', cost: '₹20' },
        snack: { name: 'Watermelon Slices + Lemon Salt Drink', macros: 'P: 1g | C: 16g | F: 0g | Cal: 70', cost: '₹15' }
      },
      expensive: {
        breakfast: { name: 'Chia Seed Pudding with Mango slices', macros: 'P: 8g | C: 36g | F: 9g | Cal: 260', cost: '₹130' },
        lunch: { name: 'Premium Paneer Tikka Salad', macros: 'P: 22g | C: 14g | F: 24g | Cal: 360', cost: '₹210' },
        dinner: { name: 'Shredded Duck Breast + Rice Noodles', macros: 'P: 35g | C: 48g | F: 16g | Cal: 480', cost: '₹420' },
        snack: { name: 'Assorted Nuts (Macadamia, Pecans) Bowl', macros: 'P: 4g | C: 8g | F: 22g | Cal: 245', cost: '₹190' }
      }
    }
  };

  const currentDayMeals = mealsDb[activeMealDay] ? mealsDb[activeMealDay][mealBudgetPreference] : null;

  // Weight goal helper calculations
  const totalChangeNeeded = Math.abs(user.history[0]?.weight - goalWeight) || 5;
  const changeDone = Math.abs(user.history[0]?.weight - currentWeight);
  const goalProgressPercent = totalChangeNeeded > 0 ? Math.min(100, Math.round((changeDone / totalChangeNeeded) * 100)) : 100;

  return (
    <section className="dashboard-section section-padding">
      <div className="container">
        
        {/* Banner */}
        <div className="dashboard-header bg-glassmorphism">
          <div>
            <span className="dashboard-welcome">Member Portal</span>
            <h2 className="dashboard-username">{user.name}</h2>
          </div>
          <button className="btn btn-secondary" onClick={onLogout} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <LogOut size={16} /> Logout
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="dashboard-tabs">
          <button className={`dash-tab ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
            Overview
          </button>
          <button className={`dash-tab ${activeTab === 'macros' ? 'active' : ''}`} onClick={() => setActiveTab('macros')}>
            Log Calories
          </button>
          <button className={`dash-tab ${activeTab === 'workout' ? 'active' : ''}`} onClick={() => setActiveTab('workout')}>
            Workout Splits
          </button>
          <button className={`dash-tab ${activeTab === 'meals' ? 'active' : ''}`} onClick={() => setActiveTab('meals')}>
            Meal Advisor
          </button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="dash-tab-content">
            
            {/* Goal Customizer Form (BMR target adjust) */}
            <div className="dash-card bg-glassmorphism" style={{ marginBottom: '2.5rem' }}>
              <div className="card-title-icon">
                <Sparkles size={20} color="var(--color-accent)" />
                <h3>Set Daily Calorie Target (BMR Calculator)</h3>
              </div>
              <form onSubmit={handleSaveBMR} className="bmr-form">
                <div className="form-group">
                  <label htmlFor="goal-select">Fitness Target Goal</label>
                  <select 
                    id="goal-select" 
                    value={fitGoal} 
                    onChange={(e) => setFitGoal(e.target.value)}
                  >
                    <option value="fat_loss">Fat Loss / Shredding (-450 kcal)</option>
                    <option value="maintenance">Weight Maintenance / Athletic</option>
                    <option value="muscle_gain">Muscle Building / Bulking (+350 kcal)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="activity-select">Daily Activity Level</label>
                  <select 
                    id="activity-select" 
                    value={activityLevel} 
                    onChange={(e) => setActivityLevel(e.target.value)}
                  >
                    <option value="sedentary">Sedentary (No Exercise)</option>
                    <option value="moderate">Moderate Training (3-4 Days/wk)</option>
                    <option value="active">Active Athlete (6+ Days/wk)</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-primary">
                  Recalculate & Save Targets
                </button>
              </form>
            </div>

            <div className="dash-overview-grid">
              
              {/* Weight Goal Box */}
              <div className="dash-card bg-glassmorphism">
                <div className="card-title-icon">
                  <Scale size={20} color="var(--color-accent)" />
                  <h3>Weight Target Tracker</h3>
                </div>
                
                <form onSubmit={handleWeightUpdate} className="weight-form">
                  <div className="weight-inputs">
                    <div className="form-group">
                      <label>Current Weight (kg)</label>
                      <input 
                        type="number" 
                        step="0.1" 
                        value={currentWeight} 
                        onChange={(e) => setCurrentWeight(e.target.value)} 
                      />
                    </div>
                    <div className="form-group">
                      <label>Goal Weight (kg)</label>
                      <input 
                        type="number" 
                        step="0.1" 
                        value={goalWeight} 
                        onChange={(e) => setGoalWeight(e.target.value)} 
                      />
                    </div>
                  </div>
                  <button type="submit" className="btn btn-secondary" style={{ width: '100%', marginTop: '1.25rem' }}>
                    Save Weight Update
                  </button>
                </form>

                <div className="weight-progress-box">
                  <div className="progress-labels">
                    <span>Start: {user.history[0]?.weight}kg</span>
                    <span className="gradient-text" style={{ fontWeight: 800 }}>Current: {currentWeight}kg</span>
                    <span>Goal: {goalWeight}kg</span>
                  </div>
                  <div className="progress-bar-bg">
                    <div className="progress-bar-fill" style={{ width: `${goalProgressPercent}%` }}></div>
                  </div>
                  <p className="progress-meta-text">Target progress: {goalProgressPercent}% achieved</p>
                </div>
              </div>

              {/* Nutrition Summary Box */}
              <div className="dash-card bg-glassmorphism">
                <div className="card-title-icon">
                  <Apple size={20} color="var(--color-accent)" />
                  <h3>Daily Calorie Budget</h3>
                </div>

                <div className="calories-stat">
                  <span className="cal-num">{totalCalories}</span>
                  <span className="cal-label">/ {targetCalories} kcal consumed</span>
                </div>
                
                <div className="cal-progress-bar">
                  <div className="cal-progress-fill" style={{ width: `${Math.min(100, Math.round((totalCalories / targetCalories) * 100))}%` }}></div>
                </div>

                <div className="macros-grid">
                  <div className="macro-box">
                    <span className="macro-gram">{totalProtein}g <span className="macro-target">/{targetProtein}g</span></span>
                    <span className="macro-lbl">Protein</span>
                    <div className="mini-fill-bar"><div className="fill" style={{ width: `${Math.min(100, Math.round((totalProtein / targetProtein) * 100))}%`, background: 'var(--color-accent)' }}></div></div>
                  </div>
                  <div className="macro-box">
                    <span className="macro-gram">{totalCarbs}g <span className="macro-target">/{targetCarbs}g</span></span>
                    <span className="macro-lbl">Carbs</span>
                    <div className="mini-fill-bar"><div className="fill" style={{ width: `${Math.min(100, Math.round((totalCarbs / targetCarbs) * 100))}%`, background: 'var(--color-accent-light)' }}></div></div>
                  </div>
                  <div className="macro-box">
                    <span className="macro-gram">{totalFat}g <span className="macro-target">/{targetFat}g</span></span>
                    <span className="macro-lbl">Fat</span>
                    <div className="mini-fill-bar"><div className="fill" style={{ width: `${Math.min(100, Math.round((totalFat / targetFat) * 100))}%`, background: 'var(--color-success)' }}></div></div>
                  </div>
                </div>

                {/* Minerals Display */}
                <div className="minerals-box">
                  <div className="mineral-item">
                    <span className="mineral-val">{totalCalcium} mg</span>
                    <span className="mineral-lbl">Calcium</span>
                  </div>
                  <div className="mineral-item">
                    <span className="mineral-val">{totalIron.toFixed(1)} mg</span>
                    <span className="mineral-lbl">Iron</span>
                  </div>
                  <div className="mineral-item">
                    <span className="mineral-val">{totalPotassium} mg</span>
                    <span className="mineral-lbl">Potassium</span>
                  </div>
                </div>
              </div>

            </div>

            {/* NEW FEATURE: Water Intake Tracker Widget */}
            <div className="dash-card bg-glassmorphism" style={{ marginTop: '2.5rem' }}>
              <div className="water-tracker-card">
                <div className="water-header">
                  <h3 style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <GlassWater size={22} color="#38bdf8" /> Daily Hydration Log (Target: 3 Liters)
                  </h3>
                  <span className="water-progress-text">{waterLogged}ml / 3000ml logged</span>
                </div>
                
                <div className="progress-bar-bg" style={{ height: '6px' }}>
                  <div className="progress-bar-fill" style={{ width: `${Math.min(100, Math.round((waterLogged / 3000) * 100))}%`, background: '#38bdf8' }}></div>
                </div>

                {/* 12 glasses, each representing 250ml */}
                <div className="glasses-grid">
                  {[...Array(12)].map((_, idx) => {
                    const threshold = (idx + 1) * 250;
                    const isFilled = waterLogged >= threshold;
                    return (
                      <button 
                        key={idx}
                        className={`glass-btn ${isFilled ? 'filled' : ''}`}
                        onClick={() => handleToggleWaterCup(idx)}
                        aria-label={`Log glass ${idx + 1}`}
                      >
                        <GlassWater size={18} fill={isFilled ? '#38bdf8' : 'transparent'} />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

          </div>
        )}

        {/* Macros Log Tab */}
        {activeTab === 'macros' && (
          <div className="dash-tab-content">
            <div className="dash-overview-grid" style={{ gridTemplateColumns: '1.2fr 0.8fr' }}>
              
              {/* Autocomplete Smart Search */}
              <div className="dash-card bg-glassmorphism">
                <div className="card-title-icon">
                  <Search size={20} color="var(--color-accent)" />
                  <h3>Smart Autocomplete Food Search</h3>
                </div>
                
                <p style={{ fontSize: '0.875rem', marginBottom: '1.5rem' }}>Type to search food templates. Calories, macros, and minerals are automatically calculated.</p>

                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1.5rem', flexWrap: 'wrap' }} className="customizer-split">
                  <div className="lead-form" style={{ position: 'relative' }}>
                    
                    {/* Search Field */}
                    <div className="form-group" style={{ position: 'relative' }}>
                      <label htmlFor="food-search-box">Search Food Database</label>
                      <input 
                        id="food-search-box"
                        type="text" 
                        placeholder="Type paneer, chicken, egg, oats..." 
                        value={searchQuery}
                        onChange={(e) => handleSearchChange(e.target.value)}
                        onFocus={() => { if (searchQuery.trim().length > 0) setShowSuggestions(true); }}
                      />
                      
                      {/* Autocomplete Suggestions Box */}
                      {showSuggestions && suggestions.length > 0 && (
                        <div className="search-dropdown">
                          {suggestions.map(s => (
                            <div 
                              key={s.key} 
                              className="search-item" 
                              onClick={() => handleSelectSuggestion(s.key)}
                            >
                              {s.name}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Portions grams input */}
                    <div className="form-group">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <label htmlFor="weight-input">Portion weight (grams)</label>
                        <span style={{ fontWeight: 800, color: 'var(--color-accent)' }}>{foodWeightGrams} g</span>
                      </div>
                      <input 
                        id="weight-input"
                        type="number"
                        min="10"
                        max="1000"
                        value={foodWeightGrams}
                        onChange={(e) => setFoodWeightGrams(parseInt(e.target.value) || 0)}
                      />
                    </div>

                    <button 
                      type="button" 
                      className="btn btn-primary" 
                      onClick={handleAddFoodCustomizer}
                      style={{ width: '100%', marginTop: '1rem' }}
                      disabled={!activeFood}
                    >
                      Log Calculated Dish
                    </button>
                  </div>

                  {/* Estimator Card Display */}
                  <div className="customizer-box">
                    <span className="customizer-title">{activeFood ? activeFood.name : 'No Food Selected'}</span>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9375rem' }}>
                        <span>Calories:</span>
                        <strong style={{ color: 'var(--color-accent-light)' }}>{calcCalories} kcal</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9375rem' }}>
                        <span>Protein:</span>
                        <strong>{calcProtein} g</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9375rem' }}>
                        <span>Carbs:</span>
                        <strong>{calcCarbs} g</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9375rem' }}>
                        <span>Fat:</span>
                        <strong>{calcFat} g</strong>
                      </div>
                    </div>

                    <div className="minerals-box" style={{ marginTop: '1.25rem' }}>
                      <div className="mineral-item" style={{ padding: '0.4rem' }}>
                        <span className="mineral-val" style={{ fontSize: '0.8125rem' }}>{calcCalcium}mg</span>
                        <span className="mineral-lbl" style={{ fontSize: '0.625rem' }}>Calcium</span>
                      </div>
                      <div className="mineral-item" style={{ padding: '0.4rem' }}>
                        <span className="mineral-val" style={{ fontSize: '0.8125rem' }}>{calcIron}mg</span>
                        <span className="mineral-lbl" style={{ fontSize: '0.625rem' }}>Iron</span>
                      </div>
                      <div className="mineral-item" style={{ padding: '0.4rem' }}>
                        <span className="mineral-val" style={{ fontSize: '0.8125rem' }}>{calcPotassium}mg</span>
                        <span className="mineral-lbl" style={{ fontSize: '0.625rem' }}>Potassium</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Custom Manual Entry (Backup fallback) */}
                <hr className="pricing-divider" style={{ margin: '2rem 0' }} />
                <h4 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Log Custom Food manually (Fallback)</h4>
                <form onSubmit={handleAddFoodManual} className="customizer-split" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1rem' }} className="weight-inputs">
                    <div className="form-group">
                      <input 
                        type="text" 
                        required 
                        placeholder="Food Item name" 
                        value={foodName}
                        onChange={(e) => setFoodName(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <input 
                        type="number" 
                        required 
                        placeholder="Calories (kcal)" 
                        value={calories}
                        onChange={(e) => setCalories(e.target.value)}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <input 
                        type="number" 
                        required 
                        placeholder="Protein (g)" 
                        value={protein}
                        onChange={(e) => setProtein(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <input 
                        type="number" 
                        required 
                        placeholder="Carbs (g)" 
                        value={carbs}
                        onChange={(e) => setCarbs(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <input 
                        type="number" 
                        required 
                        placeholder="Fat (g)" 
                        value={fat}
                        onChange={(e) => setFat(e.target.value)}
                      />
                    </div>
                  </div>
                  <button type="submit" className="btn btn-secondary">Add Custom Food Item</button>
                </form>
              </div>

              {/* Logged List */}
              <div className="dash-card bg-glassmorphism">
                <h3 style={{ fontSize: '1.25rem' }}>Today's Logged Items ({loggedFoods.length})</h3>
                <hr className="pricing-divider" style={{ margin: '1rem 0' }} />
                
                {loggedFoods.length === 0 ? (
                  <p style={{ textAlign: 'center', padding: '3.5rem 0', color: 'var(--text-tertiary)' }}>
                    No meals logged today yet. Type above to search the database!
                  </p>
                ) : (
                  <div className="logged-items-list">
                    {loggedFoods.map(food => (
                      <div className="logged-food-row" key={food.id}>
                        <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginRight: '0.5rem' }}>
                          <h4 style={{ fontSize: '0.9375rem', overflow: 'hidden', textOverflow: 'ellipsis' }}>{food.name}</h4>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                            P: {food.protein}g | C: {food.carbs}g | F: {food.fat}g | {food.time}
                            {food.calcium > 0 && ` | Ca: ${food.calcium}mg`}
                          </span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
                          <span style={{ fontSize: '0.9375rem', fontWeight: 800, color: 'var(--color-accent)' }}>
                            {food.calories} Cal
                          </span>
                          <button 
                            className="btn-trash" 
                            onClick={() => handleDeleteFood(food.id)}
                            aria-label="Delete item"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* Workout Split Tab */}
        {activeTab === 'workout' && (
          <div className="dash-tab-content">
            <div className="workout-layout">
              {/* Day selection sidebar */}
              <div className="day-chips">
                {[1, 2, 3, 4, 5, 6, 7].map(day => (
                  <button 
                    key={day} 
                    className={`day-chip ${activeWorkoutDay === day ? 'active' : ''}`}
                    onClick={() => setActiveWorkoutDay(day)}
                  >
                    Day {day}
                  </button>
                ))}
              </div>

              {/* Workout splits detail */}
              <div className="dash-card bg-glassmorphism">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div>
                    <h3 style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <Dumbbell size={20} color="var(--color-accent)" /> 
                      Day {activeWorkoutDay} Exercise Schedule
                    </h3>
                    <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>Completed: {dayCompletedCount} / {dayTotalCount} exercises ({workoutProgressPercent}%)</p>
                  </div>
                  
                  {/* Gym vs Home toggle */}
                  <div className="workout-toggle">
                    <button 
                      className={`toggle-option ${workoutType === 'gym' ? 'active' : ''}`}
                      onClick={() => setWorkoutType('gym')}
                    >
                      Gym Workout
                    </button>
                    <button 
                      className={`toggle-option ${workoutType === 'home' ? 'active' : ''}`}
                      onClick={() => setWorkoutType('home')}
                    >
                      Home Workout
                    </button>
                  </div>
                </div>

                <div className="progress-bar-bg" style={{ marginBottom: '2rem' }}>
                  <div className="progress-bar-fill" style={{ width: `${workoutProgressPercent}%` }}></div>
                </div>

                <div className="exercises-checklist">
                  {currentDayExercises.map((ex, idx) => {
                    const isCompleted = (completedWorkouts[exerciseStatusKey] || []).includes(idx);
                    return (
                      <div 
                        key={idx} 
                        className={`exercise-row ${isCompleted ? 'completed' : ''}`}
                        onClick={() => handleToggleExercise(activeWorkoutDay, workoutType, idx)}
                      >
                        <div className="check-box">
                          {isCompleted && <CheckCircle2 size={18} color="var(--color-accent)" fill="rgba(0, 229, 255, 0.2)" />}
                        </div>
                        <span className="exercise-text">{ex}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Meal Advisor Tab */}
        {activeTab === 'meals' && (
          <div className="dash-tab-content">
            <div className="workout-layout">
              {/* Day selection sidebar */}
              <div className="day-chips">
                {[1, 2, 3, 4, 5, 6, 7].map(day => (
                  <button 
                    key={day} 
                    className={`day-chip ${activeMealDay === day ? 'active' : ''}`}
                    onClick={() => setActiveMealDay(day)}
                  >
                    Day {day}
                  </button>
                ))}
              </div>

              {/* Meal splits advisor */}
              <div className="dash-card bg-glassmorphism">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
                  <div>
                    <h3 style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <Apple size={20} color="var(--color-accent)" /> 
                      Day {activeMealDay} Diet Recommendation
                    </h3>
                    <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>Select your budget preference to see optimized protein sources</p>
                  </div>
                  
                  {/* Cheap vs Expensive toggle */}
                  <div className="workout-toggle">
                    <button 
                      className={`toggle-option ${mealBudgetPreference === 'cheap' ? 'active' : ''}`}
                      onClick={() => setMealBudgetPreference('cheap')}
                    >
                      Budget / Cheap
                    </button>
                    <button 
                      className={`toggle-option ${mealBudgetPreference === 'expensive' ? 'active' : ''}`}
                      onClick={() => setMealBudgetPreference('expensive')}
                    >
                      Premium / Expensive
                    </button>
                  </div>
                </div>

                {currentDayMeals ? (
                  <div className="meals-advice-grid">
                    {['breakfast', 'lunch', 'dinner', 'snack'].map(type => {
                      const meal = currentDayMeals[type];
                      return (
                        <div className="meal-advice-card" key={type}>
                          <div className="meal-header">
                            <span className="meal-type">{type.toUpperCase()}</span>
                            <span className="meal-cost">{meal.cost}</span>
                          </div>
                          <h4 className="meal-name">{meal.name}</h4>
                          <span className="meal-macros">{meal.macros}</span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p>No meal details found for this day.</p>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
