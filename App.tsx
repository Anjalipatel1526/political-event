
import React, { useState, useEffect } from 'react';
import { Screen, Event, TicketTier } from './types';
import { MOCK_EVENTS } from './constants';
import HomeScreen from './screens/HomeScreen';
import DetailsScreen from './screens/DetailsScreen';
import TicketSelectionScreen from './screens/TicketSelectionScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import PassScreen from './screens/PassScreen';
import ScannerScreen from './screens/ScannerScreen';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.HOME);
  const [selectedEvent, setSelectedEvent] = useState<Event>(MOCK_EVENTS[0]);
  const [selectedTier, setSelectedTier] = useState<TicketTier | null>(null);

  // Sync state with hash for basic "routing"
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (Object.values(Screen).includes(hash as Screen)) {
        setCurrentScreen(hash as Screen);
      } else {
        setCurrentScreen(Screen.HOME);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (screen: Screen) => {
    window.location.hash = screen;
  };

  const handleSelectEvent = (event: Event) => {
    setSelectedEvent(event);
    navigateTo(Screen.DETAILS);
  };

  const handleBookNow = () => {
    navigateTo(Screen.SELECTION);
  };

  const handleSelectTier = (tier: TicketTier) => {
    if (tier.status === 'Invite Only') return;
    setSelectedTier(tier);
  };

  const handleContinueSelection = () => {
    if (selectedTier) {
      navigateTo(Screen.CHECKOUT);
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.HOME:
        return <HomeScreen onSelectEvent={handleSelectEvent} onNavigateAdmin={() => navigateTo(Screen.SCANNER)} />;
      case Screen.DETAILS:
        return <DetailsScreen event={selectedEvent} onBook={handleBookNow} onBack={() => navigateTo(Screen.HOME)} />;
      case Screen.SELECTION:
        return (
          <TicketSelectionScreen 
            selectedTier={selectedTier} 
            onSelectTier={handleSelectTier} 
            onContinue={handleContinueSelection}
            onBack={() => navigateTo(Screen.DETAILS)}
          />
        );
      case Screen.CHECKOUT:
        return (
          <CheckoutScreen 
            event={selectedEvent} 
            tier={selectedTier!} 
            onPay={() => navigateTo(Screen.PASS)} 
            onBack={() => navigateTo(Screen.SELECTION)}
          />
        );
      case Screen.PASS:
        return <PassScreen event={selectedEvent} tier={selectedTier!} onBack={() => navigateTo(Screen.HOME)} />;
      case Screen.SCANNER:
        return <ScannerScreen onBack={() => navigateTo(Screen.HOME)} />;
      default:
        return <HomeScreen onSelectEvent={handleSelectEvent} onNavigateAdmin={() => navigateTo(Screen.SCANNER)} />;
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-background-light dark:bg-charcoal-dark shadow-2xl relative overflow-x-hidden">
      {renderScreen()}
    </div>
  );
};

export default App;
