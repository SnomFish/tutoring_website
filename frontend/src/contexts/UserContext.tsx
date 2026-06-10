import { createContext, ReactNode, useEffect, useState } from "react";
import * as userApi from "../api/UserApi";


interface UserContextType {
    profile: userApi.Profile | null;
    isAuthenticated: boolean;
    loading: boolean;

    refresh: (
    ) => Promise<void>;

    updateUser: (
        updated: userApi.Profile
    ) => void;

    changePassword: (
        oldPassword: string,
        newPassword: string
    ) => Promise<void>;
}

export const UserContext = createContext<UserContextType>({
    profile: null,
    isAuthenticated: false,
    loading: true,
    refresh: async () => {},
    updateUser: () => {},
    changePassword: async () => {}
});


export function UserProvider({ children }: { children: ReactNode }) {
    const [profile, setUser] = useState<userApi.Profile | null>(null);
    const [loading, setLoading] = useState(true);


    const refresh = async () => {
        try {
            const data = await userApi.me();
            setUser(data);
        } catch {
            setUser(null);
        }
    };
    useEffect(() => {
        const init = async () => {
            setLoading(true);
            await refresh();
            setLoading(false);
        };
        init();
    }, []);


    const updateUser = (updated: userApi.Profile) => {
        setUser(updated);
    };


    const changePassword = async(
        oldPassword: string, 
        newPassword: string
    ) => {
        await userApi.changePassword(
            oldPassword,
            newPassword
        );
    }


    return (
        <UserContext.Provider
            value={{
                profile,
                isAuthenticated: !!profile,
                loading,
                refresh,
                updateUser,
                changePassword
            }}
        >
            {children}
        </UserContext.Provider>
    );
}