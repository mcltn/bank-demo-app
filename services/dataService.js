const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');

function readJSON(filename) {
  const filePath = path.join(dataDir, filename);
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

function getUser() {
  return readJSON('user.json');
}

function getAccounts() {
  return readJSON('accounts.json');
}

function getAccountById(id) {
  const accounts = getAccounts();
  return accounts.find(a => a.id === id) || null;
}

function getTransactions() {
  return readJSON('transactions.json');
}

function getTransactionsByAccount(accountId) {
  return getTransactions()
    .filter(t => t.accountId === accountId)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

function getRecentTransactions(limit = 5) {
  return getTransactions()
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, limit);
}

function getSummary() {
  const accounts = getAccounts();
  const transactions = getTransactions();

  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const monthlyTransactions = transactions.filter(t => {
    const d = new Date(t.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const totalBalance = accounts.reduce((sum, a) => sum + a.balance, 0);
  const monthlyIncome = monthlyTransactions
    .filter(t => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);
  const monthlyExpenses = Math.abs(
    monthlyTransactions
      .filter(t => t.amount < 0)
      .reduce((sum, t) => sum + t.amount, 0)
  );

  const categoryBreakdown = {};
  monthlyTransactions
    .filter(t => t.amount < 0)
    .forEach(t => {
      const cat = t.category;
      categoryBreakdown[cat] = (categoryBreakdown[cat] || 0) + Math.abs(t.amount);
    });

  const savingsGoal = 50000;
  const currentSavings = accounts
    .filter(a => a.type === 'savings')
    .reduce((sum, a) => sum + a.balance, 0);

  return {
    totalBalance,
    monthlyIncome,
    monthlyExpenses,
    savingsGoal,
    currentSavings,
    savingsProgress: Math.min((currentSavings / savingsGoal) * 100, 100),
    categoryBreakdown
  };
}

module.exports = {
  getUser,
  getAccounts,
  getAccountById,
  getTransactions,
  getTransactionsByAccount,
  getRecentTransactions,
  getSummary
};
