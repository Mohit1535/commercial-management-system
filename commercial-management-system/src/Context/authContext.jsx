import { createContext, useContext, useState, useEffect } from "react";
import api from "../axios/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const [token, setToken] = useState(
        localStorage.getItem("token")
    );

    // Check existing session
    const refreshSession = async () => {

        try {

            const storedToken = localStorage.getItem("token");

            if (!storedToken) {
                setUser(null);
                setToken(null);
                return;
            }

            const { data } = await api.get("/auth/session");

            setUser(data.user);
            setToken(storedToken);

        } catch (error) {

            localStorage.removeItem("token");

            setUser(null);
            setToken(null);

        } finally {

            setLoading(false);

        }
    };

    // Login
    const login = async (userName, password, role) => {

        const { data } = await api.post("/auth/login", {
            userName,
            password,
            role
        });

        localStorage.setItem("token", data.token);

        setUser(data.user);
        setToken(data.token);

        return data;

    };

    // Logout
    const logout = async () => {

        localStorage.removeItem("token");

        setUser(null);
        setToken(null);

    };

    // Automatically check session when app loads
    useEffect(() => {
        refreshSession();
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                login,
                logout,
                refreshSession
            }}
        >
            {children}
        </AuthContext.Provider>
    );

};

// Custom hook
export const useAuth = () => {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }

    return context;

};