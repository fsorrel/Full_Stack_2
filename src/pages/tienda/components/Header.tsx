import React from 'react';
import './Header.css';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  cartItemCount: number;
  onCartClick: () => void;
  onLoginClick: () => void;
  isLogged?: boolean;
  userName?: string;
}

const Header: React.FC<HeaderProps> = ({ cartItemCount, onCartClick, onLoginClick, isLogged, userName}) => {
  const navigate = useNavigate();
  return (
    <header className="header tienda-header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-icon">🛒</span>
          <h1>Tienda LEVEL-UP GAMER</h1>
        </div>

        <div className="actions">
          {isLogged ? (
           <button
              className="pill-button login-button"
              onClick={() => navigate('/tienda/cuenta')}
            >
             <span className="login-icon">👤</span>
             <span className="login-text">{userName?.split(' ')[0] || 'Mi cuenta'}</span>
           </button>
         ) : (
           <button className="pill-button login-button" onClick={onLoginClick}>
             <span className="login-icon">👤</span>
             <span className="login-text">Iniciar sesión</span>
           </button>
         )}

          <button className="pill-button cart-button" onClick={onCartClick}>
            <span className="cart-icon">🧺</span>
            <span className="cart-text">Carrito</span>
            {cartItemCount > 0 && <span className="cart-badge">{cartItemCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
