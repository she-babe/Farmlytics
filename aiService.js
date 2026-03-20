const cropDatabase = {
  tropical: {
    clay: ['Rice', 'Sugarcane', 'Banana', 'Taro', 'Coconut'],
    loam: ['Maize', 'Coffee', 'Tea', 'Cassava', 'Sweet Potato'],
    sandy: ['Cashew Nuts', 'Coconut', 'Groundnuts', 'Millet', 'Watermelon'],
    silt: ['Rice', 'Wheat', 'Vegetables', 'Sugarcane', 'Banana'],
    peat: ['Rice', 'Cranberry', 'Blueberry', 'Celery', 'Onion'],
    chalk: ['Barley', 'Spinach', 'Beetroot', 'Cabbage', 'Sweet Corn'],
    red: ['Coffee', 'Tobacco', 'Groundnuts', 'Maize', 'Cotton'],
  },
  temperate: {
    clay: ['Wheat', 'Oats', 'Barley', 'Cabbage', 'Broccoli'],
    loam: ['Corn', 'Soybeans', 'Tomatoes', 'Potatoes', 'Carrots'],
    sandy: ['Potatoes', 'Carrots', 'Radishes', 'Lettuce', 'Strawberries'],
    silt: ['Wheat', 'Corn', 'Lettuce', 'Onions', 'Garlic'],
    peat: ['Potatoes', 'Celery', 'Lettuce', 'Carrots', 'Beets'],
    chalk: ['Barley', 'Wheat', 'Lavender', 'Thyme', 'Rosemary'],
    red: ['Grapes', 'Olives', 'Corn', 'Soybeans', 'Sunflower'],
  },
  arid: {
    clay: ['Sorghum', 'Millet', 'Chickpeas', 'Lentils', 'Date Palm'],
    loam: ['Cotton', 'Sorghum', 'Sunflower', 'Sesame', 'Cowpeas'],
    sandy: ['Dates', 'Millet', 'Sorghum', 'Groundnuts', 'Cowpeas'],
    silt: ['Wheat', 'Barley', 'Cotton', 'Alfalfa', 'Melon'],
    peat: ['Dates', 'Aloe Vera', 'Cactus Fruit', 'Jojoba', 'Moringa'],
    chalk: ['Olives', 'Grapes', 'Figs', 'Almonds', 'Pomegranate'],
    red: ['Sorghum', 'Millet', 'Cowpeas', 'Groundnuts', 'Pigeon Peas'],
  },
};

const countryClimateMap = {
  Kenya: 'tropical', Tanzania: 'tropical', Uganda: 'tropical', Ethiopia: 'tropical',
  Nigeria: 'tropical', Ghana: 'tropical', Rwanda: 'tropical', Mozambique: 'tropical',
  Cameroon: 'tropical', 'Ivory Coast': 'tropical', Senegal: 'tropical', Mali: 'tropical',
  India: 'tropical', Brazil: 'tropical', Indonesia: 'tropical', Philippines: 'tropical',
  Thailand: 'tropical', Vietnam: 'tropical', Colombia: 'tropical', Mexico: 'tropical',
  USA: 'temperate', UK: 'temperate', Germany: 'temperate', France: 'temperate',
  Canada: 'temperate', Australia: 'temperate', China: 'temperate', Japan: 'temperate',
  'South Korea': 'temperate', Italy: 'temperate', Spain: 'temperate', Argentina: 'temperate',
  Egypt: 'arid', 'Saudi Arabia': 'arid', Sudan: 'arid', Libya: 'arid',
  Iran: 'arid', Iraq: 'arid', Pakistan: 'arid', Morocco: 'arid',
  Algeria: 'arid', Tunisia: 'arid', Somalia: 'arid', Namibia: 'arid',
  'South Africa': 'temperate', 'New Zealand': 'temperate', Chile: 'temperate',
};

const cropMarketData = {
  Rice: { pricePerKg: 0.85, demandLevel: 'High', seasonalPeak: 'October-December', growthDays: 120, costPerAcre: 450, yieldPerAcre: 2800 },
  Maize: { pricePerKg: 0.35, demandLevel: 'High', seasonalPeak: 'July-September', growthDays: 90, costPerAcre: 300, yieldPerAcre: 3500 },
  Wheat: { pricePerKg: 0.40, demandLevel: 'High', seasonalPeak: 'November-January', growthDays: 130, costPerAcre: 350, yieldPerAcre: 2200 },
  Coffee: { pricePerKg: 4.50, demandLevel: 'High', seasonalPeak: 'Year-round', growthDays: 270, costPerAcre: 1200, yieldPerAcre: 800 },
  Tea: { pricePerKg: 3.20, demandLevel: 'Medium', seasonalPeak: 'March-May', growthDays: 365, costPerAcre: 1500, yieldPerAcre: 1200 },
  Sugarcane: { pricePerKg: 0.05, demandLevel: 'High', seasonalPeak: 'December-March', growthDays: 365, costPerAcre: 800, yieldPerAcre: 30000 },
  Cassava: { pricePerKg: 0.15, demandLevel: 'Medium', seasonalPeak: 'Year-round', growthDays: 300, costPerAcre: 200, yieldPerAcre: 10000 },
  Banana: { pricePerKg: 0.30, demandLevel: 'High', seasonalPeak: 'Year-round', growthDays: 300, costPerAcre: 600, yieldPerAcre: 14000 },
  Tomatoes: { pricePerKg: 1.20, demandLevel: 'High', seasonalPeak: 'April-August', growthDays: 75, costPerAcre: 500, yieldPerAcre: 15000 },
  Potatoes: { pricePerKg: 0.50, demandLevel: 'High', seasonalPeak: 'September-November', growthDays: 100, costPerAcre: 400, yieldPerAcre: 12000 },
  Cotton: { pricePerKg: 1.80, demandLevel: 'Medium', seasonalPeak: 'October-December', growthDays: 160, costPerAcre: 700, yieldPerAcre: 600 },
  Sorghum: { pricePerKg: 0.30, demandLevel: 'Medium', seasonalPeak: 'August-October', growthDays: 110, costPerAcre: 250, yieldPerAcre: 2500 },
  Millet: { pricePerKg: 0.45, demandLevel: 'Medium', seasonalPeak: 'September-November', growthDays: 85, costPerAcre: 200, yieldPerAcre: 1200 },
  Groundnuts: { pricePerKg: 1.50, demandLevel: 'Medium', seasonalPeak: 'March-June', growthDays: 120, costPerAcre: 350, yieldPerAcre: 1200 },
  Soybeans: { pricePerKg: 0.55, demandLevel: 'High', seasonalPeak: 'October-December', growthDays: 100, costPerAcre: 300, yieldPerAcre: 1800 },
  Corn: { pricePerKg: 0.30, demandLevel: 'High', seasonalPeak: 'August-October', growthDays: 80, costPerAcre: 350, yieldPerAcre: 4000 },
  Carrots: { pricePerKg: 0.80, demandLevel: 'Medium', seasonalPeak: 'Year-round', growthDays: 70, costPerAcre: 300, yieldPerAcre: 12000 },
  Cabbage: { pricePerKg: 0.40, demandLevel: 'Medium', seasonalPeak: 'Year-round', growthDays: 80, costPerAcre: 350, yieldPerAcre: 20000 },
  'Sweet Potato': { pricePerKg: 0.35, demandLevel: 'Medium', seasonalPeak: 'June-September', growthDays: 120, costPerAcre: 250, yieldPerAcre: 8000 },
  Coconut: { pricePerKg: 0.25, demandLevel: 'Medium', seasonalPeak: 'Year-round', growthDays: 365, costPerAcre: 500, yieldPerAcre: 6000 },
  'Cashew Nuts': { pricePerKg: 6.00, demandLevel: 'High', seasonalPeak: 'February-May', growthDays: 365, costPerAcre: 800, yieldPerAcre: 500 },
  Watermelon: { pricePerKg: 0.20, demandLevel: 'Medium', seasonalPeak: 'December-March', growthDays: 80, costPerAcre: 400, yieldPerAcre: 18000 },
  Sunflower: { pricePerKg: 0.60, demandLevel: 'Medium', seasonalPeak: 'July-September', growthDays: 90, costPerAcre: 280, yieldPerAcre: 1200 },
  Lettuce: { pricePerKg: 1.50, demandLevel: 'Medium', seasonalPeak: 'Year-round', growthDays: 50, costPerAcre: 400, yieldPerAcre: 10000 },
  Strawberries: { pricePerKg: 3.50, demandLevel: 'High', seasonalPeak: 'May-July', growthDays: 60, costPerAcre: 1500, yieldPerAcre: 8000 },
  Barley: { pricePerKg: 0.28, demandLevel: 'Medium', seasonalPeak: 'June-August', growthDays: 90, costPerAcre: 280, yieldPerAcre: 2000 },
  Oats: { pricePerKg: 0.35, demandLevel: 'Medium', seasonalPeak: 'July-September', growthDays: 100, costPerAcre: 250, yieldPerAcre: 1800 },
  Broccoli: { pricePerKg: 1.80, demandLevel: 'Medium', seasonalPeak: 'October-March', growthDays: 80, costPerAcre: 500, yieldPerAcre: 6000 },
  Tobacco: { pricePerKg: 3.00, demandLevel: 'Medium', seasonalPeak: 'March-June', growthDays: 120, costPerAcre: 800, yieldPerAcre: 1000 },
  Dates: { pricePerKg: 2.50, demandLevel: 'Medium', seasonalPeak: 'August-November', growthDays: 365, costPerAcre: 1000, yieldPerAcre: 4000 },
  Chickpeas: { pricePerKg: 1.20, demandLevel: 'Medium', seasonalPeak: 'March-May', growthDays: 100, costPerAcre: 250, yieldPerAcre: 900 },
  Lentils: { pricePerKg: 1.00, demandLevel: 'Medium', seasonalPeak: 'April-June', growthDays: 110, costPerAcre: 250, yieldPerAcre: 800 },
  Sesame: { pricePerKg: 2.00, demandLevel: 'Medium', seasonalPeak: 'September-November', growthDays: 100, costPerAcre: 300, yieldPerAcre: 500 },
  Cowpeas: { pricePerKg: 0.80, demandLevel: 'Medium', seasonalPeak: 'July-September', growthDays: 70, costPerAcre: 200, yieldPerAcre: 800 },
  Onions: { pricePerKg: 0.60, demandLevel: 'High', seasonalPeak: 'Year-round', growthDays: 100, costPerAcre: 400, yieldPerAcre: 15000 },
  Garlic: { pricePerKg: 3.00, demandLevel: 'High', seasonalPeak: 'Year-round', growthDays: 150, costPerAcre: 600, yieldPerAcre: 4000 },
  Spinach: { pricePerKg: 1.80, demandLevel: 'Medium', seasonalPeak: 'Year-round', growthDays: 45, costPerAcre: 300, yieldPerAcre: 6000 },
  Beetroot: { pricePerKg: 0.70, demandLevel: 'Low', seasonalPeak: 'Year-round', growthDays: 60, costPerAcre: 300, yieldPerAcre: 10000 },
  Radishes: { pricePerKg: 0.90, demandLevel: 'Low', seasonalPeak: 'Year-round', growthDays: 30, costPerAcre: 200, yieldPerAcre: 8000 },
};

function getClimateZone(country) {
  return countryClimateMap[country] || 'tropical';
}

function normalizeSoilType(soil) {
  if (!soil) return 'loam';
  const s = soil.toLowerCase().trim();
  if (s.includes('clay')) return 'clay';
  if (s.includes('loam')) return 'loam';
  if (s.includes('sand')) return 'sandy';
  if (s.includes('silt')) return 'silt';
  if (s.includes('peat')) return 'peat';
  if (s.includes('chalk') || s.includes('limestone')) return 'chalk';
  if (s.includes('red') || s.includes('laterite')) return 'red';
  return 'loam';
}

function suggestCrop(country, soilType) {
  const climate = getClimateZone(country);
  const soil = normalizeSoilType(soilType);
  const crops = cropDatabase[climate]?.[soil] || cropDatabase.tropical.loam;
  return crops[0];
}

function getCropSuggestions(country, soilType) {
  const climate = getClimateZone(country);
  const soil = normalizeSoilType(soilType);
  return cropDatabase[climate]?.[soil] || cropDatabase.tropical.loam;
}

function getMarketInsights(cropName) {
  const data = cropMarketData[cropName];
  if (!data) {
    return {
      crop: cropName,
      pricePerKg: 0.50,
      demandLevel: 'Medium',
      seasonalPeak: 'Year-round',
      recommendation: `Market data for ${cropName} is limited. Consider consulting local market trends.`,
      bestTimeToSell: 'Check local market prices weekly',
      bestTimeToHarvest: 'Follow standard growth cycle',
      expectedProfitIncrease: '10-15%',
      priceHistory: generatePriceHistory(0.50),
    };
  }

  const now = new Date();
  const month = now.getMonth();
  const seasonalMultiplier = getSeasonalMultiplier(month, data.seasonalPeak);
  const currentPrice = +(data.pricePerKg * seasonalMultiplier).toFixed(2);

  return {
    crop: cropName,
    pricePerKg: currentPrice,
    basePrice: data.pricePerKg,
    demandLevel: data.demandLevel,
    seasonalPeak: data.seasonalPeak,
    recommendation: generateMarketRecommendation(cropName, data, seasonalMultiplier),
    bestTimeToSell: getBestTimeToSell(data.seasonalPeak),
    bestTimeToHarvest: getBestTimeToHarvest(data.growthDays),
    expectedProfitIncrease: `${Math.round((seasonalMultiplier - 1) * 100 + 15)}%`,
    priceHistory: generatePriceHistory(data.pricePerKg),
    supplyDemand: {
      supply: data.demandLevel === 'High' ? 'Moderate' : 'High',
      demand: data.demandLevel,
      trend: seasonalMultiplier > 1 ? 'Rising' : 'Stable',
    },
  };
}

function getSeasonalMultiplier(month, seasonalPeak) {
  if (seasonalPeak === 'Year-round') return 1.0;
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const currentMonth = monthNames[month];
  if (seasonalPeak.includes(currentMonth)) return 1.3;
  return 0.9 + Math.random() * 0.2;
}

function generateMarketRecommendation(crop, data, multiplier) {
  if (multiplier > 1.2) {
    return `${crop} is currently in peak demand season. Prices are ${Math.round((multiplier - 1) * 100)}% above base. Sell now for maximum profit.`;
  } else if (multiplier > 1.0) {
    return `${crop} market is stable with moderate demand. Consider holding stock if storage is available, as prices may rise during ${data.seasonalPeak}.`;
  }
  return `${crop} is currently in off-season. Store harvested produce and sell during ${data.seasonalPeak} for better prices.`;
}

function getBestTimeToSell(seasonalPeak) {
  if (seasonalPeak === 'Year-round') return 'Prices are stable year-round. Sell when ready.';
  return `Best selling window: ${seasonalPeak}. Plan harvest accordingly.`;
}

function getBestTimeToHarvest(growthDays) {
  const plantDate = new Date();
  const harvestDate = new Date(plantDate.getTime() + growthDays * 24 * 60 * 60 * 1000);
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `If planted today, harvest around ${monthNames[harvestDate.getMonth()]} ${harvestDate.getDate()}, ${harvestDate.getFullYear()} (~${growthDays} days)`;
}

function generatePriceHistory(basePrice) {
  const history = [];
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  for (let i = 0; i < 12; i++) {
    const variation = 0.8 + Math.random() * 0.5;
    history.push({
      month: monthNames[i],
      price: +(basePrice * variation).toFixed(2),
    });
  }
  return history;
}

function getFarmPlan(cropName) {
  const data = cropMarketData[cropName] || { growthDays: 120, costPerAcre: 400, yieldPerAcre: 3000 };
  const today = new Date();

  const stages = [
    {
      name: 'Land Preparation',
      description: `Clear and prepare your land for ${cropName} planting. Remove weeds, plow the soil, and create proper drainage channels.`,
      duration: '1-2 weeks',
      startDate: formatDate(today),
      endDate: formatDate(addDays(today, 14)),
      tasks: [
        'Clear existing vegetation and debris',
        'Plow the field to loosen soil (15-20cm depth)',
        'Level the land and create drainage channels',
        'Test soil pH and nutrient levels',
        'Add lime if soil is too acidic',
      ],
      status: 'upcoming',
      icon: '🌍',
    },
    {
      name: 'Planting',
      description: `Plant ${cropName} seeds/seedlings at proper spacing and depth for optimal growth.`,
      duration: '1 week',
      startDate: formatDate(addDays(today, 15)),
      endDate: formatDate(addDays(today, 21)),
      tasks: [
        'Select high-quality certified seeds',
        `Plant seeds at recommended depth and spacing for ${cropName}`,
        'Apply starter fertilizer (DAP or NPK)',
        'Ensure adequate soil moisture at planting',
        'Mark rows for easy management',
      ],
      status: 'upcoming',
      icon: '🌱',
    },
    {
      name: 'Fertilizer Application',
      description: 'Apply appropriate fertilizers based on soil test results and crop requirements.',
      duration: '2-3 weeks (multiple applications)',
      startDate: formatDate(addDays(today, 30)),
      endDate: formatDate(addDays(today, 50)),
      tasks: [
        'Apply basal fertilizer at planting time',
        'First top-dressing at 3-4 weeks after planting',
        'Second top-dressing at 6-8 weeks (if needed)',
        'Consider organic manure for soil health',
        'Monitor plant color for nutrient deficiency signs',
      ],
      status: 'upcoming',
      icon: '🧪',
    },
    {
      name: 'Irrigation & Water Management',
      description: 'Maintain optimal soil moisture throughout the growing season.',
      duration: `Ongoing (${data.growthDays} days)`,
      startDate: formatDate(addDays(today, 15)),
      endDate: formatDate(addDays(today, data.growthDays)),
      tasks: [
        'Set up irrigation system (drip or sprinkler recommended)',
        'Water early morning or late evening to reduce evaporation',
        'Monitor soil moisture regularly',
        'Adjust watering based on weather conditions',
        'Ensure proper drainage to prevent waterlogging',
      ],
      status: 'upcoming',
      icon: '💧',
    },
    {
      name: 'Pest & Disease Management',
      description: 'Monitor and protect crops from pests and diseases throughout growth.',
      duration: `Ongoing (${data.growthDays} days)`,
      startDate: formatDate(addDays(today, 21)),
      endDate: formatDate(addDays(today, data.growthDays)),
      tasks: [
        'Scout fields weekly for pest and disease signs',
        'Use integrated pest management (IPM) approaches',
        'Apply pesticides only when necessary',
        'Maintain field hygiene',
        'Remove and destroy diseased plants promptly',
      ],
      status: 'upcoming',
      icon: '🛡️',
    },
    {
      name: 'Harvesting',
      description: `Harvest ${cropName} at optimal maturity for best quality and market value.`,
      duration: '1-2 weeks',
      startDate: formatDate(addDays(today, data.growthDays - 7)),
      endDate: formatDate(addDays(today, data.growthDays + 7)),
      tasks: [
        `Check maturity indicators for ${cropName}`,
        'Harvest during dry weather conditions',
        'Handle produce carefully to minimize damage',
        'Sort and grade produce by quality',
        'Transport to storage or market promptly',
      ],
      status: 'upcoming',
      icon: '🌾',
    },
  ];

  return {
    crop: cropName,
    totalGrowthDays: data.growthDays,
    plantingDate: formatDate(addDays(today, 15)),
    expectedHarvestDate: formatDate(addDays(today, data.growthDays + 15)),
    stages,
  };
}

function getProfitProjection(cropName, landSize) {
  const data = cropMarketData[cropName] || { pricePerKg: 0.50, costPerAcre: 400, yieldPerAcre: 3000 };
  const acres = landSize || 1;

  const totalYield = data.yieldPerAcre * acres;
  const totalCost = data.costPerAcre * acres;
  const grossRevenue = totalYield * data.pricePerKg;
  const netProfit = grossRevenue - totalCost;

  const projections = [
    { scenario: 'Pessimistic', yieldMultiplier: 0.6, priceMultiplier: 0.8 },
    { scenario: 'Expected', yieldMultiplier: 1.0, priceMultiplier: 1.0 },
    { scenario: 'Optimistic', yieldMultiplier: 1.3, priceMultiplier: 1.2 },
  ].map(proj => ({
    scenario: proj.scenario,
    yield: Math.round(totalYield * proj.yieldMultiplier),
    revenue: +(grossRevenue * proj.yieldMultiplier * proj.priceMultiplier).toFixed(2),
    cost: +totalCost.toFixed(2),
    profit: +(grossRevenue * proj.yieldMultiplier * proj.priceMultiplier - totalCost).toFixed(2),
  }));

  return {
    crop: cropName,
    landSize: acres,
    pricePerKg: data.pricePerKg,
    yieldPerAcre: data.yieldPerAcre,
    costPerAcre: data.costPerAcre,
    totalYield,
    totalCost: +totalCost.toFixed(2),
    grossRevenue: +grossRevenue.toFixed(2),
    netProfit: +netProfit.toFixed(2),
    roi: +((netProfit / totalCost) * 100).toFixed(1),
    projections,
    monthlyBreakdown: generateMonthlyBreakdown(data, acres),
  };
}

function generateMonthlyBreakdown(data, acres) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months.map((m, i) => ({
    month: m,
    expense: +(data.costPerAcre * acres * (i < 3 ? 0.2 : i < 6 ? 0.1 : 0.05)).toFixed(2),
    revenue: +(data.yieldPerAcre * acres * data.pricePerKg * (i > 8 ? 0.25 : i > 6 ? 0.1 : 0)).toFixed(2),
  }));
}

function getRiskAlerts(cropName, weather) {
  const alerts = [];
  const data = cropMarketData[cropName];

  if (weather && weather.main) {
    const temp = weather.main.temp;
    const humidity = weather.main.humidity;

    if (temp > 35) {
      alerts.push({
        type: 'heat',
        severity: 'high',
        title: 'Extreme Heat Warning',
        description: `Temperature of ${temp}°C detected. ${cropName} may suffer heat stress.`,
        prevention: [
          'Increase irrigation frequency',
          'Apply mulch to retain soil moisture',
          'Consider shade nets for sensitive crops',
          'Water during early morning or late evening',
        ],
        icon: '🌡️',
      });
    }

    if (humidity > 85) {
      alerts.push({
        type: 'fungal',
        severity: 'medium',
        title: 'Fungal Disease Risk',
        description: `High humidity (${humidity}%) increases risk of fungal diseases on ${cropName}.`,
        prevention: [
          'Apply preventive fungicide spray',
          'Ensure proper plant spacing for air circulation',
          'Avoid overhead irrigation',
          'Remove infected plant parts immediately',
        ],
        icon: '🍄',
      });
    }

    if (humidity < 30) {
      alerts.push({
        type: 'drought',
        severity: 'high',
        title: 'Drought Risk Alert',
        description: `Very low humidity (${humidity}%). ${cropName} may face water stress.`,
        prevention: [
          'Set up drip irrigation system immediately',
          'Apply thick mulch layer (5-10cm)',
          'Reduce tillage to preserve soil moisture',
          'Consider drought-resistant varieties for next season',
        ],
        icon: '🏜️',
      });
    }
  }

  // Add general pest risk alerts
  alerts.push({
    type: 'pest',
    severity: 'medium',
    title: `Common Pests for ${cropName}`,
    description: `Monitor your ${cropName} crop regularly for common pest infestations.`,
    prevention: [
      'Scout fields at least twice per week',
      'Use pheromone traps for early detection',
      'Maintain field hygiene and remove crop debris',
      'Apply biological control agents when possible',
      'Use chemical pesticides only as last resort',
    ],
    icon: '🐛',
  });

  alerts.push({
    type: 'market',
    severity: 'low',
    title: 'Market Price Fluctuation',
    description: `${cropName} prices may fluctuate. Stay informed about local market trends.`,
    prevention: [
      'Monitor local and regional market prices weekly',
      'Join farmer cooperatives for better bargaining power',
      'Consider value-adding (processing, grading) before selling',
      'Diversify crops to reduce market dependency',
    ],
    icon: '📊',
  });

  return alerts;
}

function getNearbyLocations(district, country) {
  return {
    markets: [
      { name: `${district} Central Market`, distance: '2.5 km', type: 'Wholesale & Retail', openDays: 'Monday - Saturday', contact: '+254 700 000 001' },
      { name: `${district} Farmers Market`, distance: '5.1 km', type: 'Farmers Market', openDays: 'Wednesday & Saturday', contact: '+254 700 000 002' },
      { name: `${country} National Produce Market`, distance: '15.3 km', type: 'National Wholesale', openDays: 'Daily', contact: '+254 700 000 003' },
      { name: `${district} Cooperative Market`, distance: '8.7 km', type: 'Cooperative', openDays: 'Monday - Friday', contact: '+254 700 000 004' },
    ],
    storage: [
      { name: `${district} Cold Storage Facility`, distance: '3.2 km', type: 'Cold Storage', capacity: '500 tonnes', contact: '+254 700 000 005' },
      { name: `${district} Grain Warehouse`, distance: '6.8 km', type: 'Dry Storage', capacity: '1000 tonnes', contact: '+254 700 000 006' },
      { name: `${country} Agricultural Storage Hub`, distance: '12.5 km', type: 'Multi-purpose', capacity: '2000 tonnes', contact: '+254 700 000 007' },
    ],
  };
}

function getChatResponse(message, context) {
  const msg = message.toLowerCase();
  const crop = context.crop || 'your crop';
  const data = cropMarketData[context.crop] || null;

  if (msg.includes('plant') && (msg.includes('when') || msg.includes('time') || msg.includes('best'))) {
    return `The best time to plant ${crop} depends on your local climate. ${data ? `${crop} takes about ${data.growthDays} days to grow. ` : ''}For most tropical regions, the main planting season starts with the onset of rains (March-April or October-November). Check your weather forecast on the dashboard for the best planting window.`;
  }

  if (msg.includes('harvest') && (msg.includes('when') || msg.includes('time'))) {
    if (data) {
      return `${crop} typically takes ${data.growthDays} days from planting to harvest. ${getBestTimeToHarvest(data.growthDays)}. Watch for maturity signs like leaf yellowing, fruit firmness, or grain hardness depending on the crop.`;
    }
    return `Harvest timing varies by crop. Check the Farm Planner section on your dashboard for your specific crop's harvest timeline.`;
  }

  if (msg.includes('price') || msg.includes('sell') || msg.includes('market')) {
    if (data) {
      return `Current ${crop} price is approximately $${data.pricePerKg}/kg. ${data.demandLevel} demand. Best selling season is ${data.seasonalPeak}. Check the Market Insights section for detailed price trends and selling recommendations.`;
    }
    return `Check the Market Insights section on your dashboard for current prices and selling recommendations. I recommend monitoring local market prices weekly.`;
  }

  if (msg.includes('fertilizer') || msg.includes('nutrient')) {
    return `For ${crop}, I recommend:\n1. **Basal Application**: Apply NPK (17:17:17) at planting time at 50kg per acre\n2. **First Top-dress**: Apply CAN (Calcium Ammonium Nitrate) at 3-4 weeks after planting\n3. **Second Top-dress**: If needed, apply at 6-8 weeks\n4. Always do a soil test before applying fertilizers\n5. Consider organic manure to improve soil health long-term`;
  }

  if (msg.includes('pest') || msg.includes('disease') || msg.includes('insect')) {
    return `Common pest management tips for ${crop}:\n1. **Scout** your fields at least twice per week\n2. **Prevention**: Use certified seeds, proper spacing, and crop rotation\n3. **Biological Control**: Use beneficial insects and natural pesticides\n4. **Chemical Control**: Use pesticides only as last resort, follow manufacturer instructions\n5. Check the Risk Alerts section on your dashboard for specific pest warnings.`;
  }

  if (msg.includes('water') || msg.includes('irrigat')) {
    return `Water management for ${crop}:\n1. **Critical stages**: Flowering and fruit setting need the most water\n2. **Method**: Drip irrigation is most efficient (saves 30-50% water)\n3. **Timing**: Water early morning or late evening\n4. **Amount**: Most crops need 25-50mm per week\n5. Check dashboard weather forecast to plan irrigation around rainfall.`;
  }

  if (msg.includes('soil')) {
    return `Soil health tips:\n1. **Test annually**: Check pH, nitrogen, phosphorus, potassium levels\n2. **Organic matter**: Add compost or manure regularly\n3. **Cover crops**: Plant legumes between seasons to fix nitrogen\n4. **Mulching**: Reduces erosion and retains moisture\n5. **Avoid over-tilling**: Preserve soil structure and beneficial organisms`;
  }

  if (msg.includes('profit') || msg.includes('money') || msg.includes('income') || msg.includes('cost')) {
    if (data) {
      return `${crop} economics:\n- **Cost**: ~$${data.costPerAcre}/acre\n- **Yield**: ~${data.yieldPerAcre}kg/acre\n- **Market Price**: ~$${data.pricePerKg}/kg\n- **Estimated Revenue**: ~$${(data.yieldPerAcre * data.pricePerKg).toFixed(2)}/acre\n- **Net Profit**: ~$${(data.yieldPerAcre * data.pricePerKg - data.costPerAcre).toFixed(2)}/acre\n\nCheck the Profit Projection section for detailed analysis.`;
    }
    return `For detailed profit projections, check the Profit Projection section on your dashboard. It shows expected costs, revenue, and net profit based on your farm size and crop choice.`;
  }

  if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey') || msg.includes('habari') || msg.includes('jambo')) {
    return `Hello! 👋 I'm your Farmlytics AI assistant. I can help you with questions about:\n- 🌱 Planting & harvesting times\n- 💰 Market prices & selling strategies\n- 🧪 Fertilizer recommendations\n- 🐛 Pest & disease management\n- 💧 Irrigation & water management\n- 📊 Profit projections\n\nWhat would you like to know?`;
  }

  return `Thank you for your question about "${message}". Here are some things I can help you with:\n\n- **Planting**: Ask "When should I plant ${crop}?"\n- **Harvesting**: Ask "When should I harvest?"\n- **Market**: Ask "What's the current price of ${crop}?"\n- **Fertilizer**: Ask "What fertilizer should I use?"\n- **Pests**: Ask "How to control pests on ${crop}?"\n- **Water**: Ask "How much water does ${crop} need?"\n- **Profit**: Ask "How much profit can I make?"\n\nFeel free to ask any farming-related question!`;
}

function formatDate(date) {
  return date.toISOString().split('T')[0];
}

function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

module.exports = {
  suggestCrop,
  getCropSuggestions,
  getMarketInsights,
  getFarmPlan,
  getProfitProjection,
  getRiskAlerts,
  getNearbyLocations,
  getChatResponse,
  cropMarketData,
};
