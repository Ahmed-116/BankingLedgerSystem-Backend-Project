export default function BalanceCard({ account }) {
  if (!account) return null;

  return (
    <div style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "16px" }}>
      <h3>{account.accountType || "Account"}</h3>
      <p>Account #: {account.accountNumber}</p>
      <p>Balance: {account.balance}</p>
    </div>
  );
}