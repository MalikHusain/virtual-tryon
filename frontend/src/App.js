import React, { useState, useEffect, createContext, useContext } from 'react';
import Header from './components/Header';
import HowItWorks from './components/HowItWorks';
import TryOnPage from './pages/TryOnPage';

//  Theme Context 
export const ThemeContext = createContext();
export const useTheme = () => useContext(ThemeContext);

function App() {
  const [isDark, setIsDark] = useState(true);

  // Apply class to <html> so CSS vars kick in
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.remove('light');
    } else {
      root.classList.add('light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(prev => !prev);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      <div
        className="min-h-screen transition-colors duration-300"
        style={{ background: isDark
          ? 'radial-gradient(ellipse at 20% 10%, #0d2b18 0%, #0a0f0d 55%)'
          : 'radial-gradient(ellipse at 20% 10%, #d1fae5 0%, #f0faf4 55%)'
        }}
      >
        <Header />
        <main>
          <TryOnPage />
          <HowItWorks />
        </main>
        <footer
          className="text-center py-8 text-xs border-t"
          style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
        >
          © 2026 FitAI · Virtual Try-On powered by AI · Try before you buy
        </footer>
      </div>
    </ThemeContext.Provider>
  );
}

export default App;