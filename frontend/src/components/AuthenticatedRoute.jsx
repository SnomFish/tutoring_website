import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "../contexts/UserContext";


export default function AuthenticatedRoute({ children }) {
    const { isAuthenticated, loading } = useContext(UserContext);

    if (loading) {
        return <p>Loading</p>
    };

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    };

    return children;
}