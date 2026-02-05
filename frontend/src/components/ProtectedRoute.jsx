import { Navigate } from "react-router-dom";

export function ProtectedRoute({ children }) {
    const jwt = localStorage.getItem("jwt");

    if (!jwt) {
        return <Navigate to="/" replace />;
    }

    return children;
}
