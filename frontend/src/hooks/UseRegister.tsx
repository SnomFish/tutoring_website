import { useContext, useState } from "react";
import { AuthContext } from "../contexts/AuthContext"
import { UserContext } from "../contexts/UserContext";

export function UseRegister() {
    const { register, login } = useContext(AuthContext);
    const { refresh } = useContext(UserContext);

    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    async function registerUser(
        username: string,
        email: string,
        password: string
    ) {
        setError(null);
        setLoading(true);

        try {
            await register(username, email, password);
            await refresh();
            await login(username, password);
            await refresh();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Registration failed");
            throw err;
        } finally {
            setLoading(false);
        }
    }

    return { registerUser, error, loading };
}