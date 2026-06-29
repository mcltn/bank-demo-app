const express = require('express');
const router = express.Router();
const data = require('../services/dataService');

router.get('/', (req, res) => {
  const user = data.getUser();
  const accounts = data.getAccounts();
  const recentTransactions = data.getRecentTransactions();
  const summary = data.getSummary();
  res.render('dashboard', { user, accounts, recentTransactions, summary, activePage: 'dashboard' });
});

router.get('/profile', (req, res) => {
  const user = data.getUser();
  const accounts = data.getAccounts();
  res.render('profile', { user, accounts, activePage: 'profile' });
});

router.get('/accounts', (req, res) => {
  const user = data.getUser();
  const accounts = data.getAccounts();
  res.render('accounts', { user, accounts, activePage: 'accounts' });
});

router.get('/accounts/:id', (req, res) => {
  const user = data.getUser();
  const account = data.getAccountById(req.params.id);
  if (!account) return res.status(404).render('404', { user, activePage: '' });
  const transactions = data.getTransactionsByAccount(req.params.id);
  const monthlyCredits = transactions
    .filter(t => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);
  const monthlyDebits = Math.abs(
    transactions
      .filter(t => t.amount < 0)
      .reduce((sum, t) => sum + t.amount, 0)
  );
  res.render('accountDetails', { user, account, transactions, monthlyCredits, monthlyDebits, activePage: 'accounts' });
});

module.exports = router;
