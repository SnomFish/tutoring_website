import { useContext, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { UserContext } from "../contexts/UserContext";

export function UseLogin() {
    const { login } = useContext(AuthContext);
    const { refresh } = useContext(UserContext);

    const [ error, setError ] = useState<string | null>(null);
    const [ loading, setLoading ] = useState(false);

    async function loginUser(
        username: string,
        password: string
    ) {
        setError(null);
        setLoading(true);

        try {
            await login(username, password);
            await refresh();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Login failed");
            throw err;
        } finally {
            setLoading(false);
        }
    }

    return { loginUser, error, loading };
}