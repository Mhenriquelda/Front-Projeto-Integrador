import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import CustomerRegister from './pages/CustomerRegister';
import PartnerRegister from './pages/PartnerRegister';
import Header from './components/Header';
import Footer from './components/Footer';
import './App.css'; 

function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/entrar" element={<Login />} />
          <Route path="/cadastro-cliente" element={<CustomerRegister />} />
          <Route path="/cadastro-entregador" element={<PartnerRegister />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;