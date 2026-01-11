import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { fetchProfile } from '../store/slices/profileSlice';
import { fetchBalance } from '../store/slices/transactionSlice';
import { transactionService } from '../services/transactionService';
import { formatCurrency } from '../utils/formatters';
import Header from '../components/Header';
import ProfileBalance from '../components/ProfileBalance';
import './TransactionHistory.css';

const TransactionHistory = () => {
  const dispatch = useDispatch();
  const [transactions, setTransactions] = useState([]);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const limit = 5;

  useEffect(() => {
    dispatch(fetchProfile());
    dispatch(fetchBalance());
    loadTransactions(0);
  }, [dispatch]);

  const loadTransactions = async (currentOffset) => {
    setLoading(true);
    try {
      const response = await transactionService.getTransactionHistory(currentOffset, limit);
      const newTransactions = response.data.records;
      
      if (currentOffset === 0) {
        setTransactions(newTransactions);
      } else {
        setTransactions(prev => [...prev, ...newTransactions]);
      }
      
      // Check if there are more transactions
      if (newTransactions.length < limit) {
        setHasMore(false);
      }
    } catch (error) {
      console.error('Error loading transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleShowMore = () => {
    const newOffset = offset + limit;
    setOffset(newOffset);
    loadTransactions(newOffset);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
                        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    
    return `${day} ${month} ${year} ${hours}:${minutes} WIB`;
  };

  return (
    <div className="transaction-history-container">
      <Header />
      <ProfileBalance />

      <section className="transaction-list-section">
        <div className="container">
          <h2 className="section-title">Semua Transaksi</h2>

          {transactions.length === 0 && !loading ? (
            <div className="empty-state">
              <p>Maaf tidak ada histori transaksi saat ini</p>
            </div>
          ) : (
            <>
              <div className="transactions-list">
                {transactions.map((transaction, index) => (
                  <div key={index} className="transaction-item">
                    <div className="transaction-info">
                      <div className={`transaction-amount ${transaction.transaction_type === 'TOPUP' ? 'positive' : 'negative'}`}>
                        {transaction.transaction_type === 'TOPUP' ? '+' : '-'} {formatCurrency(transaction.total_amount)}
                      </div>
                      <div className="transaction-date">
                        {formatDate(transaction.created_on)}
                      </div>
                    </div>
                    <div className="transaction-description">
                      {transaction.description}
                    </div>
                  </div>
                ))}
              </div>

              {hasMore && (
                <div className="show-more-container">
                  <button 
                    className="show-more-button"
                    onClick={handleShowMore}
                    disabled={loading}
                  >
                    {loading ? 'Loading...' : 'Show more'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default TransactionHistory;
