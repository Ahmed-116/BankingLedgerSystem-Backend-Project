const accountModel = require('../models/account.model');

async function createAccount(req, res) {
    const user=req.user;
    const {type,currency}=req.body;
    if(type && !["savings","current"].includes(type)){
        return res.status(400).json({
            message:"Type must be either savings or current"
        });
    }
    if(currency && !["PKR","USD","EUR"].includes(currency)){
        return res.status(400).json({
            message:"Currency must be either PKR, USD or EUR"
        });
    }

    const account=await accountModel.create({
        user:user._id,
        type:type || "savings",
        currency:currency || "PKR"
    })
    res.status(201).json({
        message:"Account created successfully",
        account:account
    })
}

async function getAllAccounts(req, res) {
    const user=req.user;

    const accounts=await accountModel.find({user:user._id});
    res.status(200).json({
        message:"Accounts fetched successfully",
        accounts:accounts
    })
}

async function getBalance(req, res) {
    const user=req.user;
    const {accountId} = req.params;

    const account=await accountModel.findOne({user:user._id, _id:accountId});
    if (!account) {
        return res.status(404).json({ message: 'Account not found' });
    }
     const balance=await account.getBalance();
    res.status(200).json({
        message:"Balance fetched successfully",
        balance:balance
       
    })
}
module.exports = { createAccount, getAllAccounts, getBalance };