import { useAuth } from "../context/AuthContext";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getAccounts, getBalance } from "../api/account.api";
import { logoutUser } from "../api/auth.api";


export default function Dashboard({ activeAccount, setActiveAccount }) {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [accounts, setAccounts] = useState([]);
    const [balance, setBalance] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);

    const menuRef = useRef(null);

    useEffect(() => {
        if (user) {
            setLoading(false);
        }
        getAccounts().then((response) => {
            setAccounts(response.data.accounts);
        });
    }, [user]);

    // Auto-select the first account once accounts load, if nothing is active yet
    useEffect(() => {
        if (!activeAccount && accounts.length > 0) {
            setActiveAccount(accounts[0]);
        }
    }, [accounts, activeAccount, setActiveAccount]);

    useEffect(() => {
        if (activeAccount) {
            getBalance(activeAccount._id).then((response) => {
                setBalance(response.data.balance);
            });
        }
    }, [activeAccount]);

    // Close the profile menu on outside click
    useEffect(() => {
        function handleClickOutside(e) {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setMenuOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSelectAccount = (account) => {
        setActiveAccount(account);
        setMenuOpen(false);
    };

    const handleLogout = async () => {
        try {
            await logoutUser();
            window.location.href = "/login";
        } catch (error) {
            console.error("Error logging out:", error);
        }
    };

    return (
        <div className="app-shell">
            <header className="app-shell__header navbar">
                <div className="navbar__brand">
                    <span className="navbar__brand-mark" />
                    Banking System
                </div>

                <div className="navbar__profile" ref={menuRef}>
                    <button
                        className="navbar__profile-trigger"
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        <span className="navbar__avatar">
                            {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
                        </span>
                        <span className="navbar__profile-name">{user?.name}</span>
                        <span className={`navbar__profile-caret${menuOpen ? " navbar__profile-caret--open" : ""}`}>▾</span>
                    </button>

                    {menuOpen && (
                        <div className="profile-menu">
                            <div className="profile-menu__label">Your accounts</div>

                            {accounts.map((account) => (
                                <button
                                    key={account._id}
                                    className={`profile-menu__account${activeAccount?._id === account._id ? " profile-menu__account--active" : ""}`}
                                    onClick={() => handleSelectAccount(account)}
                                >
                                    <div className="profile-menu__account-info">
                                        <span className="text-label">Account</span>
                                        <span className="profile-menu__account-number">{account._id}</span>
                                    </div>
                                    {activeAccount?._id === account._id && (
                                        <span className="profile-menu__account-check">✓</span>
                                    )}
                                </button>
                            ))}

                            <div className="profile-menu__divider" />

                            <a className="profile-menu__action" href="/settings">Settings</a>
                            <button className="profile-menu__action profile-menu__action--danger" onClick={handleLogout}>
                                Log out
                            </button>
                        </div>
                    )}
                </div>
            </header>

            <aside className="app-shell__sidebar sidebar">
                <a className="sidebar__item sidebar__item--active" href="/dashboard">Dashboard</a>
                <a className="sidebar__item" href="/history">Transaction History</a>
                <a className="sidebar__item" href="/settings">Settings</a>
            </aside>

            <main className="app-shell__main">
                <div className="dashboard__header">
                    <h1 className="heading-xl">Welcome, {user?.name}</h1>
                </div>

                {activeAccount && (
                    <div className="account-card" style={{ marginBottom: "2rem", maxWidth: "360px" }}>
                        <div className="account-card__label">Current balance</div>
                        <div className="account-card__balance">{balance} PKR</div>
                        <div className="account-card__number">{activeAccount._id}</div>
                    </div>
                )}

                <button
                    className="btn btn--primary"
                    onClick={() => {
                        if (!activeAccount) {
                            alert("Please select an account first!");
                            return;
                        }
                        navigate("/initialize-transaction")
                    }}
                >
                    Transfer money
                </button>
            </main>
        </div>
    );
}