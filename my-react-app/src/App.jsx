import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import RegisterResident from "./components/RegisterResident";
import RegisterAdmin from "./components/RegisterAdmin";
import Menu from "./components/Menu";
import Home from "./components/Home";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register-resident" element={<RegisterResident />} />
        <Route path="/register-admin" element={<RegisterAdmin />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;
