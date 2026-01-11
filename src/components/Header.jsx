import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Logo from '../assets/Website Assets/Logo.png';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Determine which page is active
  const isHomePage = location.pathname === '/';
  const isTopUpPage = location.pathname === '/topup';
  const isTransactionPage = location.pathname === '/transaction-history';
  const isProfilePage = location.pathname === '/profile';

  return (
    <header className="app-header">
      <div className="header-content">
        <button 
          onClick={() => !isHomePage && navigate('/')} 
          className="logo-section"
          style={{ cursor: isHomePage ? 'default' : 'pointer' }}
        >
          <img src={Logo} alt="SIMS PPOB" className="logo" />
          <span className="logo-text">SIMS PPOB</span>
        </button>
        <nav className="nav-menu">
          <button 
            onClick={() => !isTopUpPage && navigate('/topup')} 
            className={`nav-link ${isTopUpPage ? 'active' : ''}`}
          >
            Top Up
          </button>
          <button 
            onClick={() => !isTransactionPage && navigate('/transaction-history')} 
            className={`nav-link ${isTransactionPage ? 'active' : ''}`}
          >
            Transaction
          </button>
          <button 
            onClick={() => !isProfilePage && navigate('/profile')} 
            className={`nav-link ${isProfilePage ? 'active' : ''}`}
          >
            Akun
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
