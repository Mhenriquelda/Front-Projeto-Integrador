import { Link } from 'react-router-dom';
import './Form.css';

const Login = () => {
  return (
    <div className="form-card" style={{ maxWidth: '450px' }}>
      <h2 className="form-title" style={{ textAlign: 'center' }}>Entrar na sua conta</h2>
      <form>
        <div className="input-group">
          <label htmlFor="email">E-mail</label>
          <input type="email" id="email" placeholder="email@exemplo.com" />
        </div>
        <div className="input-group">
          <label htmlFor="password">Senha</label>
          <input type="password" id="password" />
        </div>
        <button type="submit" className="button-submit button-dark">
          Entrar
        </button>
        <p className="form-footer-text">
          <Link to="#" className="form-link">
            Esqueceu sua senha?
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;