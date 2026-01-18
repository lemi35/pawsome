export const satietyLevels = {
  low: {
    color: "#e11d48", // Red
    background: "#ffe4e6",
    description: "Low Satiety (<100 kcal). Pet needs food soon.",
    maxLevel: 100,
  },
  medium: {
    color: "#b45309", // Amber
    background: "#fef3c7",
    description: "Medium Satiety (100-250 kcal). Pet is satisfied for now.",
    maxLevel: 250,
  },
  high: {
    color: "#047857", // Green
    background: "#d1fae5",
    description: "High Satiety (>250 kcal). Pet is full or overfed.",
    maxLevel: 1000, // Theoretically unbounded, but set high
  },
};

export const petFoodHistory = {
  // Day 1 (Yesterday) - Approx 240 kcal
  [Date.now() - 86400000 * 1 - 3600000 * 4]: { name: "Wet Food (Can)", cost: 2.75 }, // 250 cal (Breakfast) -- Wait, 250 is high for one meal if goal is 250/day. Let's adjust.
  // Actually, let's use the foodOptions values. Wet (Can) is 250. So 1 can is a full day?
  // Let's mix it up. 
  // Day 1: 1 Can (250) + Treat (30) = 280 (High)
  [Date.now() - 86400000 * 2]: { name: "Wet Food (Pouch)", cost: 1.80 }, // 150 cal
  [Date.now() - 86400000 * 2 + 3600000 * 8]: { name: "Dry Kibble (1/2 cup)", cost: 0.75 }, // 175 cal
  // Total Day 1: 325 (High)

  // Day 2 (Yesterday): Pouch (150) + Blueberries (15) + Pumpkin (10) = 175 (Medium)
  [Date.now() - 86400000 * 1]: { name: "Wet Food (Pouch)", cost: 1.80 }, // 150 cal
  [Date.now() - 86400000 * 1 + 3600000 * 4]: { name: "Blueberries (Handful)", cost: 0.50 }, // 15 cal
  [Date.now() - 86400000 * 1 + 3600000 * 12]: { name: "Pumpkin Puree (1 tbsp)", cost: 0.15 }, // 10 cal

  // Day 3 (Today - partial): Dry Kibble 1/2 (175)
  [Date.now() - 3600000 * 2]: { name: "Dry Kibble (1/2 cup)", cost: 0.75 }, // 175 cal
};

export const foodOptions = [
  { name: "Dry Kibble (1 cup)", nutrition: 350 },
  { name: "Dry Kibble (1/2 cup)", nutrition: 175 },
  { name: "Wet Food (Can)", nutrition: 250 },
  { name: "Wet Food (Pouch)", nutrition: 150 },
  { name: "Raw Meat Mix (100g)", nutrition: 200 },
  { name: "Chicken Treat", nutrition: 30 },
  { name: "Beef Topper", nutrition: 50 },
  { name: "Bone Broth (1/2 cup)", nutrition: 40 },
  { name: "Dental Stick", nutrition: 60 },
  { name: "Carrot Sticks", nutrition: 20 },
  { name: "Chicken Jerky", nutrition: 80 },
  { name: "Freeze Dried Liver", nutrition: 90 },
  { name: "Salmon Oil (1 tsp)", nutrition: 45 },
  { name: "Pumpkin Puree (1 tbsp)", nutrition: 10 },
  { name: "Goat Milk (1/4 cup)", nutrition: 50 },
  { name: "Eggs (Boiled)", nutrition: 70 },
  { name: "Blueberries (Handful)", nutrition: 15 },
  { name: "Duck Neck", nutrition: 120 },
  { name: "Bully Stick", nutrition: 150 },
  { name: "Rabbit Ear", nutrition: 60 },
  { name: "Sweet Potato Chews", nutrition: 40 },
  { name: "Cheese Code (Small)", nutrition: 55 },
  { name: "Rice (1/2 cup)", nutrition: 100 },
  { name: "Peanut Butter (1 tsp)", nutrition: 90 },
];

const digestionRateHours = 4;
export const DAILY_CALORIE_GOAL = 250;

export function calculateCurrentSatiety(historyData, asOfTime = null) {
  const currentTime = asOfTime || Date.now();
  const digestionHalfLife = digestionRateHours * 60 * 60 * 1000;
  const maxAge = 24 * 60 * 60 * 1000; // Consider food mostly digested after 24h

  let totalSatiety = 0;

  for (const [timestamp, entry] of Object.entries(historyData)) {
    const entryTime = parseHistoryKey(timestamp);
    const timeElapsed = currentTime - entryTime;

    // Ignore entries older than 24 hours
    if (timeElapsed <= maxAge && timeElapsed >= 0) {
      const nutritionInitial = getNutritionAmount(entry.name);

      // Calculate remaining satiety (decaying effect)
      const remainingSatiety =
        nutritionInitial * Math.pow(0.5, timeElapsed / digestionHalfLife);
      totalSatiety += remainingSatiety;
    }
  }

  return totalSatiety.toFixed(2);
}

// Helper function to get nutrition amount based on the food name
export function getNutritionAmount(foodName) {
  const food = foodOptions.find((f) => f.name === foodName);
  return food ? food.nutrition : 0;
}

export function getSatietyLevel(satietyValue) {
  const value = parseFloat(satietyValue);

  if (value < satietyLevels.low.maxLevel) return "Low";
  if (value < satietyLevels.medium.maxLevel) return "Medium";
  return "High";
}

export function getTopThreeFoods(historyData) {
  const foodCount = {};

  // Count occurrences of each food type
  for (const entry of Object.values(historyData)) {
    const foodName = entry.name;
    if (foodCount[foodName]) {
      foodCount[foodName]++;
    } else {
      foodCount[foodName] = 1;
    }
  }

  // Convert foodCount object to an array of [foodName, count] and sort by count
  const sortedFoods = Object.entries(foodCount).sort((a, b) => b[1] - a[1]);

  // Calculate total foods consumed
  const totalFoods = Object.values(foodCount).reduce(
    (sum, count) => sum + count,
    0
  );

  // Get the top 3 most popular foods
  const topThree = sortedFoods.slice(0, 3).map(([foodName, count]) => {
    const percentage = ((count / totalFoods) * 100).toFixed(2);
    return {
      foodName: foodName,
      count: count,
      percentage: percentage + "%",
    };
  });

  return topThree;
}

export function timeSinceConsumption(utcMilliseconds) {
  const now = Date.now();
  const diffInMilliseconds = now - utcMilliseconds;

  // Convert to seconds, minutes, hours, days, and months
  const seconds = Math.floor(diffInMilliseconds / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const months = Math.floor(days / 30);

  // Get the remainder for each unit
  const remainingDays = days % 30;
  const remainingHours = hours % 24;
  const remainingMinutes = minutes % 60;
  const remainingSeconds = seconds % 60;

  // Construct the string
  let result = "";
  if (months > 0) result += `${months}M `;
  if (remainingDays > 0) result += `${remainingDays}D `;
  if (remainingHours > 0) result += `${remainingHours}H `;
  if (remainingMinutes > 0) result += `${remainingMinutes}M `;
  if (remainingSeconds > 0 || result === "") result += `${remainingSeconds}S`;

  return result.trim();
}

export function calculateFoodStats(petFoodHistory) {
  const dailyStats = {};
  let totalFoods = 0;
  let totalCost = 0;
  let totalNutrition = 0;
  let totalDaysWithFood = 0;

  for (const [timestamp, food] of Object.entries(petFoodHistory)) {
    const entryTime = parseHistoryKey(timestamp);
    const date = new Date(entryTime).toISOString().split("T")[0];
    const nutrition = getNutritionAmount(food.name);
    const cost = parseFloat(food.cost);

    // Initialize or update the daily stats
    if (!dailyStats[date]) {
      dailyStats[date] = { nutrition: 0, cost: 0, count: 0 };
    }

    dailyStats[date].nutrition += nutrition;
    dailyStats[date].cost += cost;
    dailyStats[date].count += 1;

    // Update totals
    totalFoods += 1;
    totalCost += cost;
  }

  const days = Object.keys(dailyStats).length;
  for (const [date, stats] of Object.entries(dailyStats)) {
    if (stats.nutrition > 0) {
      totalNutrition += stats.nutrition;
      totalDaysWithFood += 1;
    }
  }

  // Calculate average daily nutrition and average daily cost
  const averageDailyNutrition =
    totalDaysWithFood > 0
      ? (totalNutrition / totalDaysWithFood).toFixed(2)
      : 0;
  const averageDailyCost =
    totalDaysWithFood > 0 ? (totalCost / totalDaysWithFood).toFixed(2) : 0;

  return {
    daily_nutrition: averageDailyNutrition,
    daily_cost: averageDailyCost,
    average_foods: (days > 0 ? (totalFoods / days).toFixed(2) : 0),
    total_cost: totalCost.toFixed(2),
  };
}

// Get start and end timestamps for a given date
export function getDateRangeTimestamps(date) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);

  const end = new Date(date);
  end.setHours(23, 59, 59, 999);

  return {
    start: start.getTime(),
    end: end.getTime()
  };
}

// Format date for display (Today, Yesterday, or formatted date)
export function formatDateDisplay(date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const compareDate = new Date(date);
  compareDate.setHours(0, 0, 0, 0);

  if (compareDate.getTime() === today.getTime()) {
    return "Today";
  } else if (compareDate.getTime() === yesterday.getTime()) {
    return "Yesterday";
  } else {
    return compareDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }
}

// Calculate stats for a specific day
export function calculateDayStats(petFoodHistory, selectedDate) {
  const { start, end } = getDateRangeTimestamps(selectedDate);

  let dayNutrition = 0;
  let dayCost = 0;
  let dayCount = 0;

  for (const [timestamp, food] of Object.entries(petFoodHistory)) {
    const ts = parseHistoryKey(timestamp);
    if (ts >= start && ts <= end) {
      dayNutrition += getNutritionAmount(food.name);
      dayCost += parseFloat(food.cost);
      dayCount += 1;
    }
  }

  return {
    day_nutrition: dayNutrition.toFixed(2),
    day_cost: dayCost.toFixed(2),
    day_count: dayCount
  };
}

export function parseHistoryKey(key) {
  // If key is all digits, it's a numeric timestamp (legacy)
  if (/^\d+$/.test(key)) {
    return parseInt(key);
  }
  // Otherwise assume ISO string or other date format
  return new Date(key).getTime();
}
