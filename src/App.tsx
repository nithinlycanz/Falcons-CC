import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Matches from './components/Matches';
import Players from './components/Players';
import Tournament from './components/Tournament';
import Sponsors from './components/Sponsors';
import Admin from './components/Admin';
import Footer from './components/Footer';

function App() {
  const [currentSection, setCurrentSection] = useState('home');

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'home': return <Home />;
      case 'matches': return <Matches />;
      case 'players': return <Players />;
      case 'tournament': return <Tournament />;
      case 'sponsors': return <Sponsors />;
      case 'admin': return <Admin />;
      default: return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0d1b2a]">
      <Navbar currentSection={currentSection} onSectionChange={setCurrentSection} />
      <main>
        {renderCurrentSection()}
      </main>
      {currentSection !== 'admin' && <Footer />}
    </div>
  );
}

export default App;