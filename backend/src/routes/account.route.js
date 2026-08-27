const express = require('express');
const {authMiddleware} = require('../middleware/auth.middleware');
const {createAccount} = require('../controllers/account.controller');
const {getAllAccounts} = require('../controllers/account.controller');
const {getBalance} = require('../controllers/account.controller');

const router = express.Router();

router.post('/create', authMiddleware, createAccount);

router.get('/get', authMiddleware,getAllAccounts); 

router.get('/balance/:accountId',authMiddleware,getBalance); 



module.exports = router;