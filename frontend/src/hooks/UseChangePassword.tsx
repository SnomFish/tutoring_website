import { useContext, useState } from "react";
import { UserContext } from "../contexts/UserContext";

export function useChangePassword() {
    const { refresh, changePassword } = useContext(UserContext);

    const [ error, setError ] = useState<string | null>(null);
    const [ loading, setLoading ] = useState(false);

    async function changeUserPassword(
        oldPassword: string,
        newPassword: string
    ) {
        setError(null);
        setLoading(true);

        try {
            await changePassword(oldPassword, newPassword);
            await refresh();
        } catch (err) {
            setError(err instanceof Error ? err.message : "Password change failed");
            throw err;
        } finally {
            setLoading(false);
        }
    }

    return { changeUserPassword, error, loading };
}