import { createContext, useContext, useState ,useEffect} from "react";
import { logoutUser } from "../api/auth.api";
import {getCurrentUser} from "../api/auth.api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null); // starts empty, filled in by Login.jsx
    const [loading, setLoading] = useState(true);


    useEffect(() => {

     const checkCurrentUser = async () => {
        try {
            const response = await getCurrentUser();
            setUser(response.data.user);
        } catch (error) {
            console.log(error.message);
        } finally {
            setLoading(false);
        }
        };
        checkCurrentUser();

    }, []);

    const logout = async () => {
        await logoutUser();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, setUser, logout ,loading}}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);


