import { Navigate, useLocation } from "react-router-dom";
import { authService } from "@/services/authService";

interface ProtectedRouteProps {
    children: React.ReactNode;
    requiredRole?: 'ADMIN' | 'USER';
}

const ProtectedRoute = ({ children, requiredRole }: ProtectedRouteProps) => {
    const isAuthenticated = authService.isAuthenticated();
    const userRole = authService.getUserRole();
    const location = useLocation();

    if (!isAuthenticated) {
        // Redirect to login but save the attempted location
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (requiredRole && userRole !== requiredRole) {
        // Authenticated but wrong role
        if (userRole === 'ADMIN') {
            return <Navigate to="/admin" replace />;
        } else {
            // User trying to access Admin page -> Block
            return <Navigate to="/dashboard" replace />;
        }
    }

    return <>{children}</>;
};

export default ProtectedRoute;
