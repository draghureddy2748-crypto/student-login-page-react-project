// Simulated Authentication Utility

// We will use localStorage to store registered users
// We will use cookies to maintain the active session

export const registerUser = (userData) => {
  const users = JSON.parse(localStorage.getItem('users')) || [];
  
  // Check if user already exists
  const exists = users.find(u => u.email === userData.email);
  if (exists) {
    return { success: false, message: 'Email already registered' };
  }

  // Create new user
  const newUser = {
    ...userData,
    id: Date.now().toString()
  };
  
  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));
  
  return { success: true, user: newUser };
};

export const loginUser = (email, password) => {
  const users = JSON.parse(localStorage.getItem('users')) || [];
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    // Set a cookie for the session that expires in 1 day
    const d = new Date();
    d.setTime(d.getTime() + (24 * 60 * 60 * 1000));
    document.cookie = `sessionToken=${user.id};expires=${d.toUTCString()};path=/`;
    
    // Set active user in local storage to easily retrieve their data
    localStorage.setItem('currentUser', JSON.stringify(user));
    return { success: true, user };
  }
  
  return { success: false, message: 'Invalid email or password' };
};

export const logoutUser = () => {
  document.cookie = 'sessionToken=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;';
  localStorage.removeItem('currentUser');
};

export const isAuthenticated = () => {
  return document.cookie.includes('sessionToken=');
};

export const getCurrentUser = () => {
  if (!isAuthenticated()) return null;
  const userStr = localStorage.getItem('currentUser');
  return userStr ? JSON.parse(userStr) : null;
};

// Simulated mock data for Explore page
export const getOtherStudents = () => {
  const users = JSON.parse(localStorage.getItem('users')) || [];
  const currentUser = getCurrentUser();
  
  if (!currentUser) return users;
  
  // Return everyone except current user
  return users.filter(u => u.id !== currentUser.id);
};

export const connectWithStudent = (studentId) => {
  const currentUser = getCurrentUser();
  if (!currentUser) return false;

  // Initialize connections array if it doesn't exist
  if (!currentUser.connections) {
    currentUser.connections = [];
  }

  // Prevent duplicates
  if (!currentUser.connections.includes(studentId)) {
    currentUser.connections.push(studentId);
    
    // Update current user in local storage
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // Also update the main users array
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const updatedUsers = users.map(u => u.id === currentUser.id ? currentUser : u);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    
    return true;
  }
  return false;
};

// Simulated messages in localStorage
export const getMessages = (userId1, userId2) => {
  const allMessages = JSON.parse(localStorage.getItem('messages')) || [];
  return allMessages.filter(
    msg => (msg.fromId === userId1 && msg.toId === userId2) ||
           (msg.fromId === userId2 && msg.toId === userId1)
  ).sort((a, b) => a.timestamp - b.timestamp);
};

export const sendMessage = (fromId, toId, text) => {
  const allMessages = JSON.parse(localStorage.getItem('messages')) || [];
  const newMessage = {
    id: Date.now().toString(),
    fromId,
    toId,
    text,
    timestamp: Date.now()
  };
  
  allMessages.push(newMessage);
  localStorage.setItem('messages', JSON.stringify(allMessages));
  return newMessage;
};

