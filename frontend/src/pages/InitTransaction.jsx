import { useState, useEffect } from "react";
import { initializeTransaction } from "../api/transaction.api";

export default function InitTransaction({ activeAccount }) {

    const [toAccount, setToAccount] = useState("");
    const [amount, setAmount] = useState("");
    const [idempotencyKey, setIdempotencyKey] = useState("");
    const [transactionData, setTransactionData] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if(!activeAccount||!toAccount||!amount||!idempotencyKey){
                alert("Please fill in all fields.");
                return;
            }
            const transactionData = await initializeTransaction({ fromAccount: activeAccount._id, toAccount, amount, idempotencyKey });
            console.log("Transaction initialized successfully:", transactionData);
            setTransactionData(transactionData.data.transaction);
        } catch (error) {
            console.error("Error occurred while submitting transaction:", error);
        }
    };

    return (
        <div className="transfer-page container" style={{ paddingBlock: "2rem" }}>
            <h1 className="heading-xl">Transfer money</h1>
            <p className="text-muted" style={{ marginBottom: "1.5rem" }}>
                Send money to another account.
            </p>

            <form className="transfer-page__form" onSubmit={handleSubmit}>

                <div className="field">
                    <label className="field__label" htmlFor="toAccount">To account</label>
                    <input
                        className="input"
                        type="text"
                        id="toAccount"
                        value={toAccount}
                        onChange={(e) => setToAccount(e.target.value)}
                    />
                </div>

                <div className="field">
                    <label className="field__label" htmlFor="amount">Amount</label>
                    <input
                        className="input figure"
                        type="number"
                        id="amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                    />
                </div>

                <div className="field">
                    <label className="field__label" htmlFor="idempotencyKey">Idempotency key</label>
                    <input
                        className="input"
                        type="text"
                        id="idempotencyKey"
                        value={idempotencyKey}
                        onChange={(e) => setIdempotencyKey(e.target.value)}
                    />
                </div>

                <div className="security-note">
                    <span>This transfer is protected by an idempotency key to prevent duplicate charges</span>
                </div>

                <button className="btn btn--primary" type="submit">Submit transaction</button>
            </form>

            {transactionData && (
                <div className="card" style={{ marginTop: "2rem" }}>
                    <div className="card__header">
                        <h2 className="card__title">Transaction details</h2>
                        <span className={`badge badge--${transactionData.status === "completed" ? "success" : "warning"}`}>
                            {transactionData.status}
                        </span>
                    </div>
                    <div className="transfer-page__review">
                        <div className="transfer-page__review-row">
                            <span className="text-muted">Transaction ID</span>
                            <span className="figure">{transactionData._id}</span>
                        </div>
                        <div className="transfer-page__review-row">
                            <span className="text-muted">Amount</span>
                            <span className="amount">{transactionData.amount}</span>
                        </div>
                        <div className="transfer-page__review-row">
                            <span className="text-muted">From account</span>
                            <span className="account-number">{transactionData.activeAccount}</span>
                        </div>
                        <div className="transfer-page__review-row">
                            <span className="text-muted">To account</span>
                            <span className="account-number">{transactionData.toAccount}</span>
                        </div>
                        <div className="transfer-page__review-row">
                            <span className="text-muted">Idempotency key</span>
                            <span className="figure">{transactionData.idempotencyKey}</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}