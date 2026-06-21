// src/contexts/AuthContext.js

import React, { Component, useContext } from 'react';
import { auth } from '../../firebase'; // Adjust this path if needed
import { onAuthStateChanged, signOut as firebaseSignOut } from 'firebase/auth';

// Create context
const AuthContext = React.createContext();

// Export the consumer hook
export function useAuth() {
  return useContext(AuthContext);
}

// AuthProvider as a class component
export class AuthProvider extends Component {
  state = {
    currentUser: null,
    loading: true
  };

  componentDidMount() {
    // Set up Firebase auth state listener
    this.unsubscribe = onAuthStateChanged(auth, (user) => {
      this.setState({
        currentUser: user,
        loading: false
      });
      console.log('Auth state changed. Current user:', user ? user.uid : 'No user');
    });
  }

  componentWillUnmount() {
    if (this.unsubscribe) {
      this.unsubscribe();
    }
  }

  // Sign out user
  signOut = async () => {
    try {
      await firebaseSignOut(auth);
      console.log('User signed out successfully.');
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  };

  render() {
    const value = {
      currentUser: this.state.currentUser,
      loading: this.state.loading,
      signOut: this.signOut
    };

    return (
      <AuthContext.Provider value={value}>
        {!this.state.loading && this.props.children}
      </AuthContext.Provider>
    );
  }
}
