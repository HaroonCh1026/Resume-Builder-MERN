import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useHistory, Link } from 'react-router-dom';
import styles from './Profile.module.css';

function ProfilePage() {
  const { currentUser, loading, signOut } = useAuth();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const history = useHistory();

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      await signOut();
      history.push('/login');
    } catch (error) {
      alert(`Error signing out: ${error.message}`);
    } finally {
      setIsSigningOut(false);
    }
  };

  if (loading) return (
    <div className={styles['profile-container']}>
      <div className={styles['loading-spinner']}></div>
      <p>Loading user data...</p>
    </div>
  );

  if (!currentUser) return (
    <div className={styles['profile-container']}>
      <p>Please <Link to="/login" className={`${styles.button} ${styles['button-primary']}`}>log in</Link> to view your profile.</p>
    </div>
  );

  return (
    <div className={styles['profile-container']}>
      <div className={styles['profile-header']}>
        <div>
          <h1 className={styles['profile-title']}>Your Profile</h1>
          <div className={styles['user-details']}>
            <div className={styles['detail-row']}>
              <span className={styles['detail-label']}>Email:</span>
              <span className={styles['detail-value']}>{currentUser.email}</span>
            </div>
            <div className={styles['detail-row']}>
              <span className={styles['detail-label']}>Account Created:</span>
              <span className={styles['detail-value']}>
                {currentUser.metadata?.creationTime || 'N/A'}
              </span>
            </div>
            <div className={styles['detail-row']}>
              <span className={styles['detail-label']}>Last Login:</span>
              <span className={styles['detail-value']}>
                {currentUser.metadata?.lastSignInTime || 'N/A'}
              </span>
            </div>
          </div>
        </div>
        <div className={styles['user-avatar']}>
          {currentUser.email.charAt(0).toUpperCase()}
        </div>
      </div>

      <div className={styles['profile-actions']}>
        <button
          onClick={handleSignOut}
          disabled={isSigningOut}
          className={`${styles.button} ${styles['button-danger']}`}
        >
          {isSigningOut ? (
            <>
              <span className={styles['loading-spinner']}></span>
              Signing Out...
            </>
          ) : 'Sign Out'}
        </button>
        <Link to="/" className={`${styles.button} ${styles['button-secondary']}`}>
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default ProfilePage;