import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import PublicPage from './pages/PublicPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';

//  Token yoxdursa, Login-ə atır ( Kuki ilə)
const PrivateRoute = ({ children }) => {
  const token = Cookies.get('token'); 
  return token ? children : <Navigate to="/login" />;
};

//  Yalnız Qonaq
const GuestRoute = ({ children }) => {
  const token = Cookies.get('token');
  return !token ? children : <Navigate to="/dashboard" />;
};

// createBrowserRouter sistemi
const router = createBrowserRouter([
  {
    path: "/",
    element: <PublicPage />,
  },
  {
    path: "/login",
    element: <GuestRoute><LoginPage /></GuestRoute>,
  },
  {
    path: "/register",
    element: <GuestRoute><RegisterPage /></GuestRoute>,
  },
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <Dashboard />
      </PrivateRoute>
    ),
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;