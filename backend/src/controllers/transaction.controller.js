const transationModel = require("../models/transaction.model");
const ledgerModel = require("../models/ledger.model");
const accountModel = require("../models/account.model");
const mongoose = require("mongoose");
const emailService = require("../service/email.service");

async function createTransaction(req, res) {
  const { fromAccount, toAccount, amount, idempotencyKey } = req.body;

  if (!fromAccount || !toAccount || !amount || !idempotencyKey) {
    return res.status(400).json({ message: "Missing required fields" });
  }
  const fromUserAccount = await accountModel.findOne({ _id: fromAccount });
  const toUserAccount = await accountModel.findOne({ _id: toAccount });
  if (!fromUserAccount || !toUserAccount) {
    return res.status(404).json({ message: "From or To account not found" });
  }

  const isTransactionExists = await transationModel.findOne({ idempotencyKey });
  if (isTransactionExists) {
    if (isTransactionExists.status === "completed") {
      return res
        .status(200)
        .json({
          message: "Transaction is already processed",
          transaction: isTransactionExists,
        });
    }
    if (isTransactionExists.status === "pending") {
      return res.status(200).json({ message: "Transaction is pending" });
    }
    if (isTransactionExists.status === "failed") {
      return res.status(200).json({ message: "Transaction is failed" });
    }
    if (isTransactionExists.status === "reversed") {
      return res
        .status(200)
        .json({
          message: "Transaction is reversed",
          transaction: isTransactionExists,
        });
    }
  }

  if (
    fromUserAccount.status !== "active" ||
    toUserAccount.status !== "active"
  ) {
    return res
      .status(400)
      .json({ message: "One or both accounts are not active" });
  }

  const balance = await fromUserAccount.getBalance();
  if (balance < amount) {
    return res
      .status(400)
      .json({
        message: `Insufficient balance in account. Current balance: ${balance}.Required amount: ${amount}`,
      });
  }
  let transaction;
  try {
    const session = await mongoose.startSession();
    session.startTransaction();

    transaction = (
      await transationModel.create(
        [
          {
            fromAccount,
            toAccount,
            amount,
            idempotencyKey,
          },
        ],
        { session },
      )
    )[0];
    const creditLedgerEntry = await ledgerModel.create(
      [
        {
          account: toAccount,
          amount,
          type: "credit",
          transaction: transaction._id,
        },
      ],
      { session },
    );
    const debitLedgerEntry = await ledgerModel.create(
      [
        {
          account: fromAccount,
          amount,
          type: "debit",
          transaction: transaction._id,
        },
      ],
      { session },
    );

    // await(()=> {
    //     return new Promise((resolve) => {
    //         setTimeout(resolve, 100*1000); // Simulate a delay of 1 second
    //         }
    //     )
    // })

    transaction.status = "completed";
    await transaction.save({ session });
    await session.commitTransaction();
    session.endSession();

    await emailService.sendTransactionEmail(
      req.user.email,
      req.user.name,
      amount,
      toUserAccount._id,
    );

    return res
      .status(201)
      .json({ message: "Transaction completed successfully", transaction });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    console.error("Error occurred while processing transaction:", error);
    return res.status(400).json({ message: "Transaction failed" });
  }
}

async function createInitialTransaction(req, res) {
  // Implementation for creating an initial transaction
  const { toAccount, amount, idempotencyKey } = req.body;

  if (!toAccount || !amount || !idempotencyKey) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const toUserAccount = await accountModel.findOne({ _id: toAccount });
  if (!toUserAccount) {
    return res.status(404).json({ message: "To account not found" });
  }
  console.log("req.user:", req.user);
  const fromUserAccount = await accountModel.findOne({
    // systemUser: true,
    user: req.user._id,
  });
  if (!fromUserAccount) {
    return res.status(404).json({ message: "From account not found" });
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  const transaction = new transationModel({
    fromAccount: fromUserAccount._id,
    toAccount,
    amount,
    idempotencyKey,
    status: "pending",
  });

  const creditLedgerEntry = await ledgerModel.create(
    [
      {
        account: toAccount,
        amount,
        type: "credit",
        transaction: transaction._id,
      },
    ],
    { session },
  );
  const debitLedgerEntry = await ledgerModel.create(
    [
      {
        account: fromUserAccount._id,
        amount,
        type: "debit",
        transaction: transaction._id,
      },
    ],
    { session },
  );

  transaction.status = "completed";
  await transaction.save({ session });
  await session.commitTransaction();
  session.endSession();

  return res
    .status(201)
    .json({
      message: "Initial transaction completed successfully",
      transaction,
    });
}

module.exports = { createTransaction, createInitialTransaction };
