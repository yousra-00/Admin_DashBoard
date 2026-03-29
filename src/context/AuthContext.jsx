import { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [currentRole, setCurrentRole] = useState(() => {
        return localStorage.getItem("dashboard_role") || "Admin"; 
    });

    useEffect(() => {
        localStorage.setItem("dashboard_role", currentRole);
    }, [currentRole]);

    const switchRole = (role) => {
        setCurrentRole(role);
    };

    return (
        <AuthContext.Provider value={{ currentRole, switchRole }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}