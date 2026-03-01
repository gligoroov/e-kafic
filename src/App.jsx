import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import RoleSelect from './pages/RoleSelect';
import GuestMenu from './pages/GuestMenu';
import WaiterDashboard from './pages/WaiterDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import BillView from './components/BillView';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const token = localStorage.getItem('token');
    const userString = localStorage.getItem('user');
    const location = useLocation();

    let user = null;
    try {
        user = userString ? JSON.parse(userString) : null;
    } catch (e) {
        console.error("Greška pri parsiranju korisnika:", e);
    }

    if (!token || !user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to="/" replace />;
    }

    return children;
};

function App() {
    return (
        <Routes>
            <Route path="/" element={<RoleSelect />} />
            <Route path="/menu/:tableId" element={<GuestMenu />} />
            
            <Route path="/login" element={<Login />} />

            <Route 
                path="/bill/:tableId/:orderId" 
                element={
                    <ProtectedRoute allowedRoles={['konobar', 'gazda']}>
                        <BillView />
                    </ProtectedRoute>
                } 
            />

            <Route 
                path="/waiter" 
                element={
                    <ProtectedRoute allowedRoles={['konobar', 'gazda']}>
                        <WaiterDashboard />
                    </ProtectedRoute>
                } 
            />
            
            <Route 
                path="/admin" 
                element={
                    <ProtectedRoute allowedRoles={['gazda']}>
                        <AdminDashboard />
                    </ProtectedRoute>
                } 
            />

            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

export default App;