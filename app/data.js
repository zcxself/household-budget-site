/* Bennett Family household budget — seed data.
   All figures are illustrative sample data for November 2026.
   State is persisted in localStorage under 'bennett-budget-v1'. */

const STORAGE_KEY = 'bennett-budget-v1';

const CATEGORIES = [
  { name: 'Housing', color: '#1e6b4a' },
  { name: 'Groceries', color: '#d97706' },
  { name: 'Utilities', color: '#2563eb' },
  { name: 'Transport', color: '#7c3aed' },
  { name: 'Dining Out', color: '#db2777' },
  { name: 'Entertainment', color: '#0891b2' },
  { name: 'Health', color: '#dc2626' },
  { name: 'Shopping', color: '#65a30d' },
  { name: 'Subscriptions', color: '#9333ea' },
  { name: 'Kids & School', color: '#ea580c' },
  { name: 'Savings', color: '#0f766e' },
  { name: 'Other', color: '#64748b' }
];

const BUDGETS = {
  'Housing': 1850, 'Groceries': 650, 'Utilities': 230, 'Transport': 360,
  'Dining Out': 300, 'Entertainment': 180, 'Health': 200, 'Shopping': 260,
  'Subscriptions': 95, 'Kids & School': 340, 'Savings': 900, 'Other': 160
};

/* Jun–Oct are monthly aggregates; November is computed live from TRANSACTIONS. */
const MONTHS = [
  { key: '2026-06', label: 'June 2026', income: 6850, spending: 4980 },
  { key: '2026-07', label: 'July 2026', income: 6850, spending: 5210 },
  { key: '2026-08', label: 'August 2026', income: 7120, spending: 5460 },
  { key: '2026-09', label: 'September 2026', income: 6850, spending: 4890 },
  { key: '2026-10', label: 'October 2026', income: 6850, spending: 5340 },
  { key: '2026-11', label: 'November 2026', income: null, spending: null }
];

const TRANSACTIONS = [
  { id: 1, date: '2026-11-01', description: 'Salary — Maya Bennett', category: 'Other', amount: 3400, type: 'income' },
  { id: 2, date: '2026-11-01', description: 'Salary — Jordan Bennett', category: 'Other', amount: 2800, type: 'income' },
  { id: 3, date: '2026-11-01', description: 'Maple Grove Apartments — Rent', category: 'Housing', amount: 1850, type: 'expense' },
  { id: 4, date: '2026-11-03', description: 'Whole Foods Market', category: 'Groceries', amount: 98.40, type: 'expense' },
  { id: 5, date: '2026-11-03', description: 'Netflix', category: 'Subscriptions', amount: 15.49, type: 'expense' },
  { id: 6, date: '2026-11-04', description: 'Shell — Fuel', category: 'Transport', amount: 48.20, type: 'expense' },
  { id: 7, date: '2026-11-05', description: 'City Power & Light', category: 'Utilities', amount: 98.40, type: 'expense' },
  { id: 8, date: '2026-11-05', description: 'Blue Apron', category: 'Groceries', amount: 64.90, type: 'expense' },
  { id: 9, date: '2026-11-06', description: 'Metro Transit Pass', category: 'Transport', amount: 96.00, type: 'expense' },
  { id: 10, date: '2026-11-07', description: "Trader Joe's", category: 'Groceries', amount: 72.35, type: 'expense' },
  { id: 11, date: '2026-11-07', description: 'AMC Theatres — Family Movie', category: 'Entertainment', amount: 32.00, type: 'expense' },
  { id: 12, date: '2026-11-08', description: 'CVS Pharmacy', category: 'Health', amount: 41.20, type: 'expense' },
  { id: 13, date: '2026-11-08', description: 'Audible', category: 'Subscriptions', amount: 14.95, type: 'expense' },
  { id: 14, date: '2026-11-09', description: 'Chipotle', category: 'Dining Out', amount: 28.40, type: 'expense' },
  { id: 15, date: '2026-11-10', description: 'Amazon', category: 'Shopping', amount: 76.50, type: 'expense' },
  { id: 16, date: '2026-11-10', description: 'Spotify', category: 'Subscriptions', amount: 11.99, type: 'expense' },
  { id: 17, date: '2026-11-11', description: 'Water & Sewer — City Utilities', category: 'Utilities', amount: 62.30, type: 'expense' },
  { id: 18, date: '2026-11-12', description: 'Whole Foods Market', category: 'Groceries', amount: 86.75, type: 'expense' },
  { id: 19, date: '2026-11-12', description: 'Piano Lessons — Emma', category: 'Kids & School', amount: 85.00, type: 'expense' },
  { id: 20, date: '2026-11-12', description: 'Dry Cleaning — Main Street Cleaners', category: 'Other', amount: 24.00, type: 'expense' },
  { id: 21, date: '2026-11-13', description: 'Uber', category: 'Transport', amount: 24.60, type: 'expense' },
  { id: 22, date: '2026-11-14', description: 'Olive Garden — Family Dinner', category: 'Dining Out', amount: 64.80, type: 'expense' },
  { id: 23, date: '2026-11-14', description: 'Target', category: 'Shopping', amount: 62.40, type: 'expense' },
  { id: 24, date: '2026-11-15', description: 'Freelance — Design Work', category: 'Other', amount: 650, type: 'income' },
  { id: 25, date: '2026-11-15', description: 'Savings Transfer — Emergency Fund', category: 'Savings', amount: 900, type: 'expense' },
  { id: 26, date: '2026-11-15', description: 'Gym Membership — FitLife', category: 'Health', amount: 35.00, type: 'expense' },
  { id: 27, date: '2026-11-16', description: 'Costco', category: 'Groceries', amount: 112.20, type: 'expense' },
  { id: 28, date: '2026-11-16', description: 'Internet — Spectrum', category: 'Utilities', amount: 59.99, type: 'expense' },
  { id: 29, date: '2026-11-17', description: 'Shell — Fuel', category: 'Transport', amount: 42.15, type: 'expense' },
  { id: 30, date: '2026-11-17', description: 'School Lunch Program', category: 'Kids & School', amount: 60.00, type: 'expense' },
  { id: 31, date: '2026-11-18', description: 'Starbucks', category: 'Dining Out', amount: 18.75, type: 'expense' },
  { id: 32, date: '2026-11-18', description: 'Disney+', category: 'Subscriptions', amount: 13.99, type: 'expense' },
  { id: 33, date: '2026-11-19', description: 'Dentist — Bright Smile Dental', category: 'Health', amount: 85.00, type: 'expense' },
  { id: 34, date: '2026-11-19', description: "Trader Joe's", category: 'Groceries', amount: 58.60, type: 'expense' },
  { id: 35, date: '2026-11-19', description: 'Home Depot — Light Bulbs', category: 'Other', amount: 38.60, type: 'expense' },
  { id: 36, date: '2026-11-20', description: 'Uber Eats', category: 'Dining Out', amount: 36.50, type: 'expense' },
  { id: 37, date: '2026-11-20', description: 'H&M', category: 'Shopping', amount: 58.30, type: 'expense' },
  { id: 38, date: '2026-11-21', description: 'Kids Soccer Registration', category: 'Kids & School', amount: 95.00, type: 'expense' },
  { id: 39, date: '2026-11-21', description: 'Apple iCloud', category: 'Subscriptions', amount: 2.99, type: 'expense' },
  { id: 40, date: '2026-11-22', description: 'Whole Foods Market', category: 'Groceries', amount: 74.45, type: 'expense' },
  { id: 41, date: '2026-11-22', description: 'Movie Night — Regal Cinemas', category: 'Entertainment', amount: 28.50, type: 'expense' },
  { id: 42, date: '2026-11-23', description: 'Shell — Fuel', category: 'Transport', amount: 39.80, type: 'expense' },
  { id: 43, date: '2026-11-23', description: 'Walgreens Pharmacy', category: 'Health', amount: 32.75, type: 'expense' },
  { id: 44, date: '2026-11-24', description: 'Thanksgiving Groceries — Costco', category: 'Groceries', amount: 58.30, type: 'expense' },
  { id: 45, date: '2026-11-24', description: "Pizza Night — Domino's", category: 'Dining Out', amount: 42.60, type: 'expense' },
  { id: 46, date: '2026-11-25', description: 'School Supplies — Staples', category: 'Kids & School', amount: 48.50, type: 'expense' },
  { id: 47, date: '2026-11-25', description: 'Amazon', category: 'Shopping', amount: 64.20, type: 'expense' },
  { id: 48, date: '2026-11-25', description: 'Concert Tickets — Local Theater', category: 'Entertainment', amount: 68.00, type: 'expense' },
  { id: 49, date: '2026-11-26', description: 'Farmers Market', category: 'Groceries', amount: 36.80, type: 'expense' },
  { id: 50, date: '2026-11-26', description: 'Uber', category: 'Transport', amount: 19.40, type: 'expense' },
  { id: 51, date: '2026-11-26', description: 'Bookstore — Barnes & Noble', category: 'Other', amount: 27.95, type: 'expense' },
  { id: 52, date: '2026-11-26', description: 'Board Game Night — Toy Store', category: 'Entertainment', amount: 24.90, type: 'expense' }
];

const GOALS = [
  { id: 1, name: 'Emergency Fund', target: 10000, saved: 6450, note: 'Six months of essentials, for peace of mind.' },
  { id: 2, name: 'Family Vacation', target: 3500, saved: 1850, note: 'A week at the beach next summer.' },
  { id: 3, name: 'New Car', target: 12000, saved: 4200, note: 'Replace the 2014 sedan before next winter.' },
  { id: 4, name: 'Home Down Payment', target: 40000, saved: 9800, note: 'Saving toward our first house.' }
];

/* Recurring monthly bills, taken from the November transactions above.
   Each bill's amount and due day match one transaction in TRANSACTIONS,
   so the bills page always agrees with the ledger. */
const BILLS = [
  { name: 'Rent — Maple Grove Apartments', amount: 1850.00, dueDay: 1, category: 'Housing' },
  { name: 'Netflix', amount: 15.49, dueDay: 3, category: 'Subscriptions' },
  { name: 'City Power & Light', amount: 98.40, dueDay: 5, category: 'Utilities' },
  { name: 'Metro Transit Pass', amount: 96.00, dueDay: 6, category: 'Transport' },
  { name: 'Audible', amount: 14.95, dueDay: 8, category: 'Subscriptions' },
  { name: 'Spotify', amount: 11.99, dueDay: 10, category: 'Subscriptions' },
  { name: 'Piano Lessons — Emma', amount: 85.00, dueDay: 12, category: 'Kids & School' },
  { name: 'Savings Transfer — Emergency Fund', amount: 900.00, dueDay: 15, category: 'Savings' },
  { name: 'Gym Membership — FitLife', amount: 35.00, dueDay: 15, category: 'Health' },
  { name: 'Internet — Spectrum', amount: 59.99, dueDay: 16, category: 'Utilities' },
  { name: 'Water & Sewer — City Utilities', amount: 62.30, dueDay: 17, category: 'Utilities' },
  { name: 'Disney+', amount: 13.99, dueDay: 18, category: 'Subscriptions' },
  { name: 'Apple iCloud', amount: 2.99, dueDay: 21, category: 'Subscriptions' }
];

/* The 50/30/20 rule groups, by the site's own 12 categories. */
const RULE_GROUPS = [
  { name: 'Needs', target: 50, categories: ['Housing', 'Groceries', 'Utilities', 'Transport', 'Health', 'Kids & School'], note: 'Rent, groceries, utilities, transport, health and the kids — the must-pays.' },
  { name: 'Wants', target: 30, categories: ['Dining Out', 'Entertainment', 'Shopping', 'Subscriptions', 'Other'], note: 'Eating out, fun, shopping, streaming and everything else nice to have.' },
  { name: 'Savings', target: 20, categories: ['Savings'], note: 'Money moved to savings before it can be spent.' }
];

/* The household's monthly saving habit: $900 moves to savings on the 15th. */
const MONTHLY_SAVING = 900;

function seedState() {
  return {
    budgets: Object.assign({}, BUDGETS),
    transactions: TRANSACTIONS.map(function (t) { return Object.assign({}, t); }),
    goals: GOALS.map(function (g) { return Object.assign({}, g); }),
    nextTxId: 100,
    nextGoalId: 100
  };
}

function loadState() {
  try {
    var raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && parsed.transactions && parsed.budgets && parsed.goals) return parsed;
    }
  } catch (e) { /* corrupted storage: fall through to seed */ }
  var fresh = seedState();
  saveState(fresh);
  return fresh;
}

function saveState(state) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable */ }
}
