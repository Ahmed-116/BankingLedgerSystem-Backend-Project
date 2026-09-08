import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import { useState } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import InitTransaction from "./pages/InitTransaction";
import CreateAccount from "./pages/CreateAccount";

export default function App() {

  const [activeAccount, setActiveAccount] = useState(null);
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
              {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard
              activeAccount={activeAccount}
              setActiveAccount={setActiveAccount}
            />} />
            <Route
              path="/initialize-transaction"
              element={<InitTransaction 
                activeAccount={activeAccount}
              />}
            />
            <Route path="/create-account" element={<CreateAccount />} />
          
          </Route>
          
          
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
