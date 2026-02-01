
import { StrictMode } from 'react';
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './app/contexts/AuthContext';
import { ProductsProvider } from './app/contexts/ProductsContext';
import LandingPage from './app/pages/LandingPage';
import CustomerStore from './app/pages/CustomerStore';
import AdminLogin from './app/pages/AdminLogin';
import AdminDashboard from './app/pages/AdminDashboard';
import CheckoutPage from './app/pages/CheckoutPage';
import OrderSuccessPage from './app/pages/OrderSuccessPage';
import { Toaster } from './app/components/ui/sonner';
import "./styles/index.css";

// Protected Route Component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/admin" replace />;
}

function App() {
  return (
    <StrictMode>
      <BrowserRouter>
        <AuthProvider>
          <ProductsProvider>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/home" element={<CustomerStore />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/order-success" element={<OrderSuccessPage />} />
              <Route path="/admin" element={<AdminLogin />} />
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <Toaster position="bottom-right" />
          </ProductsProvider>
        </AuthProvider>
      </BrowserRouter>
    </StrictMode>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
  