import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AuthProvider } from './contexts/AuthContext';
import { ToastProvider } from './contexts/ToastContext';
import { Admin } from './pages/Admin';
import { AnimalDetails } from './pages/AnimalDetails';
import { AnimalsList } from './pages/AnimalsList';
import { Login } from './pages/Login';
import { MyAdoptions } from './pages/MyAdoptions';
import { Register } from './pages/Register';
import { RescueReport } from './pages/RescueReport';
import { AdminRoute } from './routes/AdminRoute';
import { ProtectedRoute } from './routes/ProtectedRoute';

export function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<AnimalsList />} />
              <Route path="/animais/:id" element={<AnimalDetails />} />
              <Route path="/login" element={<Login />} />
              <Route path="/cadastro" element={<Register />} />

              <Route element={<ProtectedRoute />}>
                <Route path="/minhas-solicitacoes" element={<MyAdoptions />} />
                <Route path="/resgate" element={<RescueReport />} />
              </Route>

              <Route element={<AdminRoute />}>
                <Route path="/admin" element={<Admin />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}
