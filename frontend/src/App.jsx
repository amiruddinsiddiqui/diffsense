import LandingPage from "./pages/LandingPage.jsx";
import { Route, Routes } from "react-router-dom";
import { DashboardPage } from "./pages/dashboard/DashboardPage.jsx";
import AuthSuccess from "./auth/AuthSuccess.jsx";
import { UserProfile } from "./pages/UserProfile.jsx";
import { ProtectedRoute } from "./components/ProtectedRoute.jsx";

function App() {
    return (
        <Routes>
            {/* Public */}
            <Route index element={<LandingPage />} />
            <Route path="/auth-success" element={<AuthSuccess />} />

            {/* Protected */}
            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <DashboardPage />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/profile"
                element={
                    <ProtectedRoute>
                        <UserProfile />
                    </ProtectedRoute>
                }
            />
        </Routes>
    );
}

export default App;
