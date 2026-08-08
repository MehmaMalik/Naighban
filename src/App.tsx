import React, { useState, useEffect } from 'react';
import { LoginVerificationScreen } from './components/LoginVerificationScreen';
import { HeaderWithMenu } from './components/HeaderWithMenu';
import { HomeScreen } from './components/HomeScreen';
import { SubmitReportScreen } from './components/SubmitReportScreen';
import { TicketDetailsScreen } from './components/TicketDetailsScreen';
import { ResidentScreen } from './components/ResidentScreen';
import { AuthorityDashboardScreen } from './components/AuthorityDashboardScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { BottomNav } from './components/BottomNav';
import { MobileContainer } from './components/MobileContainer';
import { getCurrentUser, subscribeToStore } from './services/store';
import { NavigationTab } from './types';

export function App() {
  const [user, setUser] = useState(getCurrentUser());
  const [activeTab, setActiveTab] = useState<NavigationTab>('home');
  const [isSubmitScreenOpen, setIsSubmitScreenOpen] = useState(false);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToStore(() => {
      setUser(getCurrentUser());
    });
    return unsubscribe;
  }, []);

  if (!user.isLoggedIn) {
    return <LoginVerificationScreen onLoginSuccess={() => setUser(getCurrentUser())} />;
  }

  // Calculate screen title for top header bar
  const getHeaderTitle = () => {
    if (selectedTicketId) return `Ticket #${selectedTicketId.replace('TCK-', '')}`;
    if (isSubmitScreenOpen) return "Submit Safety Report";
    if (activeTab === 'home') return "Nigheban";
    if (activeTab === 'reports') return "Reports Feed";
    if (activeTab === 'dashboard') return "Authority Dashboard";
    if (activeTab === 'settings') return "Settings";
    return "Nigheban";
  };

  const handleHeaderBack = () => {
    if (selectedTicketId) {
      setSelectedTicketId(null);
    } else if (isSubmitScreenOpen) {
      setIsSubmitScreenOpen(false);
    } else if (activeTab !== 'home') {
      setActiveTab('home');
    }
  };

  return (
    <MobileContainer>
      <div className="flex flex-col min-h-[680px] h-full justify-between bg-slate-50 flex-1 relative">

        {/* Global Header Bar with Menu (☰) and Back Button (←) on ALL pages */}
        <HeaderWithMenu
          title={getHeaderTitle()}
          showBack={true}
          onBack={handleHeaderBack}
          activeTab={activeTab}
          onTabChange={(tab) => {
            setSelectedTicketId(null);
            setIsSubmitScreenOpen(false);
            setActiveTab(tab);
          }}
          onLogout={() => setUser(getCurrentUser())}
        />

        {/* Main Content Area */}
        <main className="p-4 flex-1 overflow-y-auto">
          {selectedTicketId ? (
            <TicketDetailsScreen
              ticketId={selectedTicketId}
              onBack={() => setSelectedTicketId(null)}
            />
          ) : isSubmitScreenOpen ? (
            <SubmitReportScreen
              onBack={() => setIsSubmitScreenOpen(false)}
              onSuccess={() => {
                setIsSubmitScreenOpen(false);
                setActiveTab('reports');
              }}
            />
          ) : (
            <>
              {activeTab === 'home' && (
                <HomeScreen
                  onNavigateToReports={() => setActiveTab('reports')}
                  onOpenSubmitScreen={() => setIsSubmitScreenOpen(true)}
                  onSelectTicket={(id) => setSelectedTicketId(id)}
                />
              )}

              {activeTab === 'reports' && (
                <ResidentScreen
                  onOpenSubmitScreen={() => setIsSubmitScreenOpen(true)}
                  onSelectTicket={(id) => setSelectedTicketId(id)}
                />
              )}

              {activeTab === 'dashboard' && (
                <AuthorityDashboardScreen
                  onSelectTicket={(id) => setSelectedTicketId(id)}
                />
              )}

              {activeTab === 'settings' && (
                <SettingsScreen onLogout={() => setUser(getCurrentUser())} />
              )}
            </>
          )}
        </main>

        {/* Bottom Navigation Bar */}
        <BottomNav
          activeTab={activeTab}
          onTabChange={(tab) => {
            setSelectedTicketId(null);
            setIsSubmitScreenOpen(false);
            setActiveTab(tab);
          }}
        />

      </div>
    </MobileContainer>
  );
}

export default App;
