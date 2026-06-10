import { useContext } from "react";
import { UserContext } from "../contexts/UserContext";

export function UseProfile() {
    const { profile, loading, isAuthenticated, refresh } = useContext(UserContext);
    return { profile, loading, isAuthenticated, refresh };
}