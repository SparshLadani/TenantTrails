import { createContext, useContext, useState, useEffect } from "react";

const API = import.meta.env.VITE_API_URL;
const authenticationContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // On load, check if the cookie is still valid
    useEffect(() => {
        fetch(`${API}/api/auth/me`, { credentials: "include" })
            .then((r) => (r.ok ? r.json() : null))
            .then((data) => setUser(data?.user ?? null))
            .finally(() => setLoading(false));
    }, []);

    async function login(email, password) {
        const res = await fetch(`${API}/api/auth/login`, {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });
        if (!res.ok) throw new Error("Invalid credentials");
        const data = await res.json();
        setUser(data.user);
    }

    async function signup(name, email, password) {
        const res = await fetch(`${API}/api/auth/signup`, {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password }),
        });
        if (!res.ok) throw new Error("Signup failed");
        const data = await res.json();
        setUser(data.user);
    }

    async function logout() {
        await fetch(`${API}/api/auth/logout`, {
            method: "POST",
            credentials: "include",
        });
        setUser(null);
    }

    return (
        <authenticationContext.Provider value={{ user, loading, login, signup, logout }}>
            {children}
        </authenticationContext.Provider>
    );
}

export function useAuth() {
    return useContext(authenticationContext);
}
