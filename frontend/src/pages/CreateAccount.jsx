import {createAccount} from "../api/account.api";

export default function CreateAccount() {
    let [accountType, setAccountType] = useState("savings");
    let [currency, setCurrency] = useState("PKR");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await createAccount({ type: accountType, currency });
            console.log("Account created successfully:", response.data);
        } catch (error) {
            console.error("Error occurred while creating account:", error);
        }

    return (
        <div className="create-account-container">
            <h2>Create Account</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="accountType">Account Type:</label>
                    <select
                        id="accountType"
                        value={accountType}
                        onChange={(e) => setAccountType(e.target.value)}
                    >
                        <option value="savings">Savings</option>
                        <option value="current">Current</option>
                    </select>
                    <label htmlFor="currency">Currency:</label>
                    <select
                        id="currency"
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value)}
                    >
                        <option value="PKR">PKR</option>
                        <option value="USD">USD</option>
                        <option value="EUR">EUR</option>
                    </select>
                </div>

                <button type="submit">Create Account</button>
            </form>
        </div>


    )
}}