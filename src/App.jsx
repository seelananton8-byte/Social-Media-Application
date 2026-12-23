import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";

function Login() {
  return <div>Connectly Login</div>;
}

function Register() {
  return <div>Connectly Register</div>;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;