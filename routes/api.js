const express = require('express');
const router = express.Router();
const data = require('../services/dataService');

router.get('/user', (req, res) => {
  res.json(data.getUser());
});

router.get('/accounts', (req, res) => {
  res.json(data.getAccounts());
});

router.get('/accounts/:id', (req, res) => {
  const account = data.getAccountById(req.params.id);
  if (!account) return res.status(404).json({ error: 'Account not found' });
  res.json(account);
});

router.get('/accounts/:id/transactions', (req, res) => {
  const account = data.getAccountById(req.params.id);
  if (!account) return res.status(404).json({ error: 'Account not found' });
  res.json(data.getTransactionsByAccount(req.params.id));
});

router.get('/transactions/recent', (req, res) => {
  res.json(data.getRecentTransactions());
});

router.get('/summary', (req, res) => {
  res.json(data.getSummary());
});

module.exports = router;
