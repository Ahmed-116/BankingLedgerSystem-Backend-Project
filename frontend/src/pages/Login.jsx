import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { loginUser } from "../api/auth.api";
import { useAuth } from "../context/AuthContext";

export default function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { setUser } = useAuth();

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await loginUser({ email, password });
            setUser(response.data.user);

            navigate("/dashboard");

        } catch (error) {
            console.log(error.message);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <h2 className="auth-card__title">Log in</h2>
                <p className="auth-card__subtitle">Access your account</p>

                <form className="auth-card__form" onSubmit={handleSubmit}>

                    <div className="field">
                        <label className="field__label" htmlFor="email">Email</label>
                        <input
                            className="input"
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Email"
                        />
                    </div>

                    <div className="field">
                        <label className="field__label" htmlFor="password">Password</label>
                        <input
                            className="input"
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                        />
                    </div>

                    <button className="btn btn--primary btn--block" type="submit">
                        Log in
                    </button>
                </form>

                <div className="security-note" style={{ marginTop: "1rem", justifyContent: "center" }}>
                    <span>Your connection to this session is encrypted</span>
                </div>
            </div>
        </div>
    );
}