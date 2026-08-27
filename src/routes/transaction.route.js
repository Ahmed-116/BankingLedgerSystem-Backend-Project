const express = require('express');
const transationController = require('../controllers/transaction.controller');


const router = express.Router();
const {authMiddleware} = require('../middleware/auth.middleware');
const {authSystemUserMiddleware} = require('../middleware/auth.middleware');

router.post('/transaction', authMiddleware, transationController.createTransaction);
router.post('/initialize-transaction', authSystemUserMiddleware, transationController.createInitialTransaction);

module.exports = router;
