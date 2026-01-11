import React, { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchProfile } from '../store/slices/profileSlice';
import { fetchBalance } from '../store/slices/transactionSlice';
import { fetchServices, fetchBanner } from '../store/slices/informationSlice';
import Header from '../components/Header';
import ProfileBalance from '../components/ProfileBalance';
import './Home.css';

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { services, banners } = useSelector((state) => state.information);
  
  const servicesRef = useRef(null);
  const bannersRef = useRef(null);
  const [isDraggingServices, setIsDraggingServices] = useState(false);
  const [isDraggingBanners, setIsDraggingBanners] = useState(false);
  const [startXServices, setStartXServices] = useState(0);
  const [startXBanners, setStartXBanners] = useState(0);
  const [scrollLeftServices, setScrollLeftServices] = useState(0);
  const [scrollLeftBanners, setScrollLeftBanners] = useState(0);
  const serviceOrder = [
    'PAJAK',
    'PLN',
    'PULSA',
    'PDAM',
    'PGN',
    'TV',
    'MUSIK',
    'VOUCHER_GAME',
    'VOUCHER_MAKANAN',
    'QURBAN',
    'ZAKAT',
    'PAKET_DATA'
  ];

  const sortedServices = [...services].sort((a, b) => {
    const indexA = serviceOrder.indexOf(a.service_code);
    const indexB = serviceOrder.indexOf(b.service_code);
    return indexA - indexB;
  });

  useEffect(() => {
    dispatch(fetchProfile());
    dispatch(fetchBalance());
    dispatch(fetchServices());
    dispatch(fetchBanner());
  }, [dispatch]);
  
  const handleServiceClick = (serviceCode) => {
    if (!isDraggingServices) {
      navigate(`/payment/${serviceCode}`);
    }
  };

  // Services drag handlers
  const handleMouseDownServices = (e) => {
    setIsDraggingServices(true);
    setStartXServices(e.pageX - servicesRef.current.offsetLeft);
    setScrollLeftServices(servicesRef.current.scrollLeft);
  };

  const handleMouseLeaveServices = () => {
    setIsDraggingServices(false);
  };

  const handleMouseUpServices = () => {
    setTimeout(() => setIsDraggingServices(false), 100);
  };

  const handleMouseMoveServices = (e) => {
    if (!isDraggingServices) return;
    e.preventDefault();
    const x = e.pageX - servicesRef.current.offsetLeft;
    const walk = (x - startXServices) * 2;
    servicesRef.current.scrollLeft = scrollLeftServices - walk;
  };

  // Banners drag handlers
  const handleMouseDownBanners = (e) => {
    setIsDraggingBanners(true);
    setStartXBanners(e.pageX - bannersRef.current.offsetLeft);
    setScrollLeftBanners(bannersRef.current.scrollLeft);
  };

  const handleMouseLeaveBanners = () => {
    setIsDraggingBanners(false);
  };

  const handleMouseUpBanners = () => {
    setIsDraggingBanners(false);
  };
  const handleMouseMoveBanners = (e) => {
    if (!isDraggingBanners) return;
    e.preventDefault();
    const x = e.pageX - bannersRef.current.offsetLeft;
    const walk = (x - startXBanners) * 2;
    bannersRef.current.scrollLeft = scrollLeftBanners - walk;
  };
  return (
    <div className="home-container">
      <Header />
      <ProfileBalance />
      
      {/* Services Grid */}
      <div className="services-section">
        <div className="container">
          <div 
            className="services-grid"
            ref={servicesRef}
            onMouseDown={handleMouseDownServices}
            onMouseLeave={handleMouseLeaveServices}
            onMouseUp={handleMouseUpServices}
            onMouseMove={handleMouseMoveServices}
          >
            {sortedServices.map((service) => (
              <button
                key={service.service_code}
                className="service-item"
                onClick={() => handleServiceClick(service.service_code)}
                onMouseDown={(e) => e.stopPropagation()}
              >
                <div className="service-icon">
                  <img src={service.service_icon} alt={service.service_name} />
                </div>
                <p className="service-name">{service.service_name}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Banners Section */}
      <div className="banners-section">
        <div className="container">
          <h3 className="section-title">Temukan promo menarik</h3>
          <div 
            className="banners-slider"
            ref={bannersRef}
            onMouseDown={handleMouseDownBanners}
            onMouseLeave={handleMouseLeaveBanners}
            onMouseUp={handleMouseUpBanners}
            onMouseMove={handleMouseMoveBanners}
          >
            {banners.map((banner, index) => (
              <div key={index} className="banner-item">
                <img src={banner.banner_image} alt={banner.banner_name} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
