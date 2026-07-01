import React, { createContext, useState, useEffect } from 'react';

export const SettingsContext = createContext(null);

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchSettings = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/settings');
      if (res.ok) {
        const data = await res.json();
        setSettings(data);
        
        // Apply CSS overrides based on settings globally
        if (data.accentColor) {
          document.documentElement.style.setProperty('--accent', data.accentColor);
        }
        if (data.backgroundImage) {
          document.documentElement.style.setProperty('--dynamic-bg-image', `url(${data.backgroundImage})`);
        } else {
          document.documentElement.style.setProperty('--dynamic-bg-image', `url('/bg-logo.png')`);
        }
      }
    } catch (err) {
      console.error('Failed to fetch settings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, loading, fetchSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};
