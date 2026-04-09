const categoryKeywords = {
  food: ['food', 'restaurant', 'cafe', 'coffee', 'groceries', 'snack'],
  transport: ['uber', 'taxi', 'bus', 'train', 'fuel', 'gas', 'metro'],
  housing: ['rent', 'mortgage', 'utilities', 'electricity', 'water', 'internet'],
  shopping: ['amazon', 'shopping', 'mall', 'clothes', 'apparel'],
  entertainment: ['netflix', 'spotify', 'movie', 'concert', 'game'],
  health: ['pharmacy', 'doctor', 'hospital', 'medicine', 'gym'],
  education: ['course', 'tuition', 'books', 'udemy'],
  travel: ['flight', 'hotel', 'airbnb', 'travel'],
};

const categorizeExpense = (title = '', notes = '') => {
  const text = `${title} ${notes}`.toLowerCase();
  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    if (keywords.some((k) => text.includes(k))) return category;
  }
  return 'other';
};

const generateInsights = (expenses = []) => {
  if (!expenses.length) return [];
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const avg = total / expenses.length;
  const highSpends = expenses.filter((e) => e.amount > avg * 1.5);
  const foodSpend = expenses.filter((e) => e.category === 'food').reduce((s, e) => s + e.amount, 0);

  const insights = [];
  if (highSpends.length) {
    insights.push(`You have ${highSpends.length} unusually high expenses. Consider reviewing: ${highSpends
      .slice(0, 3)
      .map((e) => e.title)
      .join(', ')}.`);
  }
  if (foodSpend > total * 0.3) insights.push('Food is over 30% of your spend; try meal prep twice a week.');
  if (total > 0 && avg > 200) insights.push('Average expense is above $200; set category budgets to curb spikes.');
  if (total > 0 && expenses.some((e) => e.category === 'transport')) {
    insights.push('Transport costs present—consider monthly passes or shared rides to reduce costs.');
  }
  return insights.length ? insights : ['Great job keeping expenses balanced this period!'];
};

module.exports = { categorizeExpense, generateInsights };
