import { createContext, ReactNode } from "react";
import * as authApi from "../api/AuthApi";


interface AuthContextType {
    register: (
        username: string,
        email: string,
        password: string
    ) => Promise<void>;

    login: (
        username: string,
        password: string
    ) => Promise<void>;

    logout: (
    ) => Promise<void>;
}


export const AuthContext = createContext<AuthContextType>({
    register: async () => {},
    login: async () => {},
    logout: async () => {}
});


export function AuthProvider({ children } : { children : ReactNode}) {

    const register = async(
        username: string,
        email: string,
        password: string
    ) => {
        await authApi.register(
            username,
            email, 
            password
        );
    }


    const login = async(
        username: string,
        password: string
    ) => {
        await authApi.login(
            username,
            password
        )
    }


    const logout = async() => {
        await authApi.logout();
    }


    return (
        <AuthContext.Provider value={{ register, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
