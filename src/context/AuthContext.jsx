import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if there is an active session on mount
    const session = localStorage.getItem('session_user');
    if (session) {
      setCurrentUser(JSON.parse(session));
    }
    setLoading(false);
  }, []);

  // Get all registered users from localStorage
  const getRegisteredUsers = () => {
    const users = localStorage.getItem('registered_users');
    return users ? JSON.parse(users) : [];
  };

  // Register a new user
  const registerUser = (userData) => {
    const users = getRegisteredUsers();
    
    // Check if email already exists
    const emailExists = users.some(u => u.email.toLowerCase() === userData.email.toLowerCase());
    if (emailExists) {
      throw new Error("An account with this email already exists.");
    }

    // Add user to the list (in a real app, password would be hashed)
    const newUser = {
      id: Date.now().toString(),
      name: userData.name,
      email: userData.email,
      mobile: userData.mobile,
      password: userData.password, // Storing password raw for prototype convenience
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('registered_users', JSON.stringify(users));
    return true;
  };

  // Login user
  const loginUser = (email, password, rememberMe) => {
    const users = getRegisteredUsers();
    const user = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!user) {
      throw new Error("Invalid email or password.");
    }

    const sessionData = {
      id: user.id,
      name: user.name,
      email: user.email,
      mobile: user.mobile
    };

    setCurrentUser(sessionData);
    localStorage.setItem('session_user', JSON.stringify(sessionData));
    
    if (rememberMe) {
      localStorage.setItem('remembered_email', email);
    } else {
      localStorage.removeItem('remembered_email');
    }

    return sessionData;
  };

  // Logout user
  const logoutUser = () => {
    setCurrentUser(null);
    localStorage.removeItem('session_user');
  };

  // Forgot password mock
  const requestPasswordReset = (email) => {
    const users = getRegisteredUsers();
    const userExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (!userExists) {
      throw new Error("No account found with this email address.");
    }
    // Store email temporarily for reset password page
    localStorage.setItem('reset_email_target', email);
    return true;
  };

  // Reset password
  const resetUserPassword = (newPassword) => {
    const email = localStorage.getItem('reset_email_target');
    if (!email) {
      throw new Error("Reset session expired. Please request a new link.");
    }

    const users = getRegisteredUsers();
    const userIndex = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (userIndex === -1) {
      throw new Error("User account not found.");
    }

    // Update password
    users[userIndex].password = newPassword;
    localStorage.setItem('registered_users', JSON.stringify(users));
    localStorage.removeItem('reset_email_target');
    return true;
  };

  const value = {
    currentUser,
    loading,
    register: registerUser,
    login: loginUser,
    logout: logoutUser,
    requestReset: requestPasswordReset,
    resetPassword: resetUserPassword
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
