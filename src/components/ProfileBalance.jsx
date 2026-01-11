import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { formatCurrency } from '../utils/formatters';
import './ProfileBalance.css';

// Import assets
import ProfilePhoto from '../assets/Website Assets/Profile Photo.png';
import BackgroundSaldo from '../assets/Website Assets/Background Saldo.png';

const ProfileBalance = () => {
  const { data: profile } = useSelector((state) => state.profile);
  const { balance } = useSelector((state) => state.transaction);
  const [showBalance, setShowBalance] = useState(false);

  return (
    <section className="profile-balance-section">
      <div className="container">
        <div className="profile-balance-wrapper">
          {/* Profile Info */}
          <div className="profile-info">
            <img 
              src={profile?.profile_image || ProfilePhoto} 
              alt="Profile" 
              className="profile-avatar"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = ProfilePhoto;
              }}
            />
            <div className="profile-text">
              <p className="greeting">Selamat datang,</p>
              <h1 className="profile-name">
                {profile?.first_name} {profile?.last_name}
              </h1>
            </div>
          </div>

          {/* Balance Card */}
          <div className="balance-card">
            <img src={BackgroundSaldo} alt="" className="balance-bg" />
            <div className="balance-content">
              <p className="balance-label">Saldo anda</p>
              <h2 className="balance-amount">
                {showBalance 
                  ? (balance ? formatCurrency(balance.balance) : 'Rp 0')
                  : 'Rp •••••••'
                }
              </h2>
              <button 
                className="balance-toggle"
                onClick={() => setShowBalance(!showBalance)}
              >
                {showBalance ? 'Tutup Saldo' : 'Lihat Saldo'}
                {showBalance ? (
                  <svg className="balance-eye-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 12C2 12 5 5 12 5C19 5 22 12 22 12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M2 12C2 12 5 19 12 19C19 19 22 12 22 12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                    <line x1="4" y1="4" x2="20" y2="20" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                ) : (
                  <svg className="balance-eye-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 5C7 5 2.73 8.11 1 12.5C2.73 16.89 7 20 12 20C17 20 21.27 16.89 23 12.5C21.27 8.11 17 5 12 5ZM12 17.5C9.24 17.5 7 15.26 7 12.5C7 9.74 9.24 7.5 12 7.5C14.76 7.5 17 9.74 17 12.5C17 15.26 14.76 17.5 12 17.5ZM12 9.5C10.34 9.5 9 10.84 9 12.5C9 14.16 10.34 15.5 12 15.5C13.66 15.5 15 14.16 15 12.5C15 10.84 13.66 9.5 12 9.5Z" fill="white"/>
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileBalance;
