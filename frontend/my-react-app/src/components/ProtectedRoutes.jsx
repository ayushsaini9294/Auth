import { Navigate } from "react-router-dom";

/**
 * Wraps a route and redirects to /login if the user is not authenticated.
 * Usage:  <ProtectedRoute user={user}><Home /></ProtectedRoute>
 */
export default function ProtectedRoute({ user, children }) {
    if (!user) {
        return <Navigate to="/login" replace />;
    }
    return children;
}
