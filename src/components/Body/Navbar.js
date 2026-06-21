import React from 'react';
import { Link, useHistory } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Navbar.module.css';

function Navbar() {
  const { currentUser, signOut } = useAuth();
  const history = useHistory();

  const handleLogout = async () => {
    try {
      await signOut();
      history.push('/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        {/* Logo/Brand */}
        <Link to="/" className={styles.navBrand}>
          ResumeBuilder
        </Link>

        {/* Navigation Links */}
        <div className={styles.navLinks}>
          <Link to="/" className={styles.navLink}>
            Home
          </Link>

          {currentUser ? (
            <>
              <div className={styles.userProfile}>
                <Link to="/profile" className={styles.profileLink}>
                  <span className={styles.profileIcon}>
                    {currentUser.email.charAt(0).toUpperCase()}
                  </span>
                </Link>
              </div>
              <button onClick={handleLogout} className={styles.navButton}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={styles.navLink}>
                Login
              </Link>
              <Link to="/signup" className={styles.navButton}>
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;