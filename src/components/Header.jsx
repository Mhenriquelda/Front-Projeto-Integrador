import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <h1 className="logo">DelivOne</h1>
        <nav>
          <Link to="/cadastro-cliente" className="button button-yellow">
            Criar conta Cliente
          </Link>
          <Link to="/cadastro-entregador" className="button button-yellow">
            Criar conta Entregador
          </Link>
          <Link to="/entrar" className="button button-dark">
            Entrar
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;