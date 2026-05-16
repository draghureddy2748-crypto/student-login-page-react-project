import React, { useState, useEffect } from 'react';
import { getCurrentUser, getMessages, sendMessage } from '../utils/auth';

const Messages = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [connections, setConnections] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([]);

  useEffect(() => {
    // Get users from local storage
    const allUsers = JSON.parse(localStorage.getItem('users')) || [];
    const user = getCurrentUser();
    setCurrentUser(user);
    
    if (user && user.connections && user.connections.length > 0) {
      // Find the user objects for the connected IDs
      const connectedUsers = allUsers.filter(u => user.connections.includes(u.id));
      setConnections(connectedUsers);
      if (connectedUsers.length > 0) {
        setActiveChat(connectedUsers[0]);
      }
    }
  }, []);

  // Fetch messages when active chat changes
  useEffect(() => {
    if (currentUser && activeChat) {
      const msgs = getMessages(currentUser.id, activeChat.id);
      setChatHistory(msgs);
    }
  }, [activeChat, currentUser]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!message.trim() || !currentUser || !activeChat) return;
    
    const newMsg = sendMessage(currentUser.id, activeChat.id, message);
    setChatHistory([...chatHistory, newMsg]);
    setMessage('');
  };

  if (connections.length === 0) {
    return (
      <div className="page-wrapper container animate-fade-in" style={{ paddingBottom: '2rem' }}>
        <div className="mb-4 text-center">
          <h2 className="mb-2 text-gradient-primary" style={{ fontSize: '2.5rem', color: '#0f172a' }}>Messages</h2>
          <p className="text-secondary" style={{ fontSize: '1.1rem', color: '#475569' }}>Talk with your connections here.</p>
        </div>
        <div className="glass-panel text-center animate-fade-in" style={{ padding: '4rem 2rem', background: 'white' }}>
          <h3 className="mb-2" style={{ color: '#1e293b' }}>No connections yet!</h3>
          <p style={{ color: '#64748b' }}>Head over to the Explore page and connect with some students first to start chatting.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper container animate-fade-in" style={{ paddingBottom: '2rem', display: 'flex', flexDirection: 'column' }}>
      <h2 className="mb-4 text-gradient-primary" style={{ fontSize: '2.5rem', color: '#0f172a' }}>Messages</h2>
      
      <div className="glass-panel" style={{ display: 'flex', height: '650px', overflow: 'hidden', padding: 0, background: 'white' }}>
        {/* Sidebar */}
        <div style={{ width: '320px', borderRight: '2px solid var(--border-color)', display: 'flex', flexDirection: 'column', background: '#f8fafc' }}>
          <div style={{ padding: '1.5rem', borderBottom: '2px solid var(--border-color)', background: 'white' }}>
            <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#1e293b' }}>Your Connections</h3>
          </div>
          <div style={{ overflowY: 'auto', flex: 1 }}>
            {connections.map(user => (
              <div 
                key={user.id} 
                onClick={() => setActiveChat(user)}
                style={{ 
                  padding: '1rem 1.5rem', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '1rem',
                  cursor: 'pointer',
                  background: activeChat?.id === user.id ? '#eff6ff' : 'transparent',
                  borderLeft: activeChat?.id === user.id ? '4px solid #3b82f6' : '4px solid transparent',
                  borderBottom: '1px solid var(--border-color)',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ 
                  width: '45px', height: '45px', borderRadius: '50%', 
                  background: 'linear-gradient(135deg, #e0f2fe, #bae6fd)',
                  border: '2px solid #3b82f6',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.2rem', color: '#3b82f6', fontWeight: 'bold',
                  position: 'relative'
                }}>
                  {user.name.charAt(0).toUpperCase()}
                  <div style={{ position: 'absolute', bottom: -2, right: -2, width: '12px', height: '12px', background: '#10b981', borderRadius: '50%', border: '2px solid white' }}></div>
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: '1rem', color: '#1e293b' }}>{user.name}</h4>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: '#10b981', fontWeight: '600' }}>Online</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        {activeChat ? (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#fdfdfd' }}>
            {/* Chat Header */}
            <div style={{ 
              padding: '1.5rem', 
              borderBottom: '2px solid var(--border-color)', 
              display: 'flex', 
              justifyContent: 'space-between',
              alignItems: 'center',
              background: 'white'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ 
                  width: '45px', height: '45px', borderRadius: '50%', 
                  background: 'linear-gradient(135deg, #3b82f6, #60a5fa)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.2rem', color: 'white', fontWeight: 'bold'
                }}>
                  {activeChat.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#1e293b' }}>{activeChat.name}</h3>
                  <span style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: '600' }}>Active now</span>
                </div>
              </div>
              
              {/* Call Icons */}
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="btn btn-secondary" style={{ padding: '0.5rem', borderRadius: '50%', width: '45px', height: '45px', display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="Voice Call">
                  📞
                </button>
                <button className="btn btn-primary" style={{ padding: '0.5rem', borderRadius: '50%', width: '45px', height: '45px', display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="Video Call">
                  📹
                </button>
              </div>
            </div>

            {/* Chat Messages */}
            <div style={{ flex: 1, padding: '2rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {chatHistory.length === 0 && (
                <div style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '2rem' }}>
                  No messages yet. Say hi! 👋
                </div>
              )}
              {chatHistory.map(msg => {
                const isMe = currentUser && msg.fromId === currentUser.id;
                return (
                  <div 
                    key={msg.id} 
                    style={{ 
                      alignSelf: isMe ? 'flex-end' : 'flex-start',
                      maxWidth: '70%',
                      background: isMe ? '#3b82f6' : '#f1f5f9',
                      border: isMe ? 'none' : '1px solid #e2e8f0',
                      padding: '1rem 1.5rem',
                      borderRadius: isMe ? '24px 24px 4px 24px' : '24px 24px 24px 4px',
                      color: isMe ? 'white' : '#1e293b',
                      boxShadow: isMe ? '0 4px 14px rgba(59, 130, 246, 0.2)' : '0 4px 6px -1px rgba(0,0,0,0.05)',
                      lineHeight: '1.5'
                    }}
                  >
                    {msg.text}
                  </div>
                );
              })}
            </div>

            {/* Chat Input */}
            <div style={{ padding: '1.5rem', borderTop: '2px solid var(--border-color)', background: 'white' }}>
              <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '1rem' }}>
                <input 
                  type="text" 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="form-input" 
                  placeholder="Type your message..." 
                  style={{ flex: 1, borderRadius: '9999px', padding: '1rem 1.5rem', background: '#f8fafc', border: '2px solid #e2e8f0' }}
                />
                <button type="submit" className="btn btn-primary" style={{ borderRadius: '9999px', padding: '0 2rem' }}>
                  Send
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', background: '#f8fafc' }}>
            Select a connection to start chatting
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;
