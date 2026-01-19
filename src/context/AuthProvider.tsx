import { useState } from "react";
import { AuthContext } from "./Authcontext";

interface AuthProviderProps {
    children: React.ReactNode;
}

interface User {
    username: string;
    // Add other user properties as needed
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState<User | null>(null);

    const login = (username: string, password: string): boolean => {

        if (username === "ajayxth" && password === "password") {
            setIsAuthenticated(true);
            setUser({ username });
            return true;
        }
        return false;
    };

    const logout = () => {
        setIsAuthenticated(false);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, login, logout, user }}>
            {children}
        </AuthContext.Provider>
    );
}