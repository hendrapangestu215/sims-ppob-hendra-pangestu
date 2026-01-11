import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchProfile } from '../store/slices/profileSlice';
import { fetchBalance } from '../store/slices/transactionSlice';
import { fetchServices } from '../store/slices/informationSlice';
import { transactionService } from '../services/transactionService';
import { formatCurrency } from '../utils/formatters';
import Header from '../components/Header';
import ProfileBalance from '../components/ProfileBalance';
import './Payment.css';

// Import assets
import Logo from '../assets/Website Assets/Logo.png';

const Payment = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { serviceCode } = useParams();
  
  const { services } = useSelector((state) => state.information);
  
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showFailedModal, setShowFailedModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentService, setCurrentService] = useState(null);

  useEffect(() => {
    dispatch(fetchProfile());
    dispatch(fetchBalance());
    dispatch(fetchServices());
  }, [dispatch]);

  useEffect(() => {
    if (services.length > 0 && serviceCode) {
      const service = services.find(s => s.service_code === serviceCode);
      setCurrentService(service);
    }
  }, [services, serviceCode]);

  const handlePayment = () => {
    setShowConfirmModal(true);
  };

  const handleConfirmPayment = async () => {
    setShowConfirmModal(false);
    setLoading(true);

    try {
      await transactionService.transaction(serviceCode);
      setShowSuccessModal(true);
      await dispatch(fetchBalance());
    } catch {
      setShowFailedModal(true);
    } finally {
      setLoading(false);
    }
  };

  const handleCloseSuccessModal = () => {
    setShowSuccessModal(false);
    navigate('/');
  };

  const handleCloseFailedModal = () => {
    setShowFailedModal(false);
  };

  const handleCancelConfirm = () => {
    setShowConfirmModal(false);
  };

  if (!currentService) {
    return (
      <div className="payment-container">
        <Header />
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="payment-container">
      <Header />
      <ProfileBalance />

      {/* Payment Form Section */}
      <section className="payment-form-section">
        <div className="container">
          <div className="payment-form-wrapper">
            <h2 className="payment-title">PemBayaran</h2>
            
            <div className="service-info">
              <img 
                src={currentService.service_icon} 
                alt={currentService.service_name}
                className="service-icon-img"
              />
              <h3 className="service-name-payment">{currentService.service_name}</h3>
            </div>

            <div className="form-group">
              <div className="input-wrapper">
                <span className="input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </span>
                <input
                  type="text"
                  value={formatCurrency(currentService.service_tariff)}
                  readOnly
                  className="payment-input"
                />
              </div>
              <button 
                onClick={handlePayment}
                className="payment-button"
                disabled={loading}
              >
                {loading ? 'Memproses...' : 'Bayar'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-icon-wrapper">
              <img src={Logo} alt="Logo" className="modal-logo" />
            </div>
            <p className="modal-text">
              Beli {currentService.service_name} senilai
            </p>
            <h3 className="modal-amount">{formatCurrency(currentService.service_tariff)} ?</h3>
            <div className="modal-actions">
              <button 
                onClick={handleConfirmPayment} 
                className="modal-button confirm"
                disabled={loading}
              >
                Ya, lanjutkan Bayar
              </button>
              <button 
                onClick={handleCancelConfirm} 
                className="modal-button cancel"
              >
                Batalkan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-icon-wrapper success">
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                <circle cx="30" cy="30" r="30" fill="#52BD94"/>
                <path d="M20 30L27 37L40 24" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <p className="modal-text">Pembayaran {currentService.service_name} sebesar</p>
            <h3 className="modal-amount">{formatCurrency(currentService.service_tariff)}</h3>
            <p className="modal-text success-text">berhasil!</p>
            <button 
              onClick={handleCloseSuccessModal} 
              className="modal-button back"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      )}

      {/* Failed Modal */}
      {showFailedModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-icon-wrapper failed">
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                <circle cx="30" cy="30" r="30" fill="#F13B2F"/>
                <path d="M22 22L38 38M38 22L22 38" stroke="white" strokeWidth="4" strokeLinecap="round"/>
              </svg>
            </div>
            <p className="modal-text">Pembayaran {currentService.service_name} sebesar</p>
            <h3 className="modal-amount">{formatCurrency(currentService.service_tariff)}</h3>
            <p className="modal-text failed-text">gagal</p>
            <button 
              onClick={handleCloseFailedModal} 
              className="modal-button back"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payment;
