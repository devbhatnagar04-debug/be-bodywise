/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './views/HomeView';
import { DiscoverView } from './views/DiscoverView';
import { CompareView } from './views/CompareView';
import { JourneyView } from './views/JourneyView';
import { LabView } from './views/LabView';
import { RewardsView } from './views/RewardsView';
import { ReviewsView } from './views/ReviewsView';
import { TexturesView } from './views/TexturesView';
import { IngredientsView } from './views/IngredientsView';
import { ProfileView } from './views/ProfileView';
import { InsightsView } from './views/InsightsView';

const AppShell: React.FC = () => {
  const { activeView, toast } = useApp();

  const renderView = () => {
    switch (activeView) {
      case 'home':
        return <HomeView />;
      case 'discover':
        return <DiscoverView />;
      case 'compare':
        return <CompareView />;
      case 'journey':
        return <JourneyView />;
      case 'lab':
        return <LabView />;
      case 'rewards':
        return <RewardsView />;
      case 'reviews':
        return <ReviewsView />;
      case 'textures':
        return <TexturesView />;
      case 'ingredients':
        return <IngredientsView />;
      case 'profile':
        return <ProfileView />;
      case 'insights':
        return <InsightsView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      <Navbar />

      <main className="flex-1">{renderView()}</main>

      <Footer />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm rounded-2xl bg-[#0E2F5C] text-white border border-[#1E477F] px-4 py-3 shadow-lg flex items-center gap-3 text-sm"
        >
          {toast.tone === 'warning' ? (
            <AlertTriangle className="w-4 h-4 text-[#FCA5A5] shrink-0" />
          ) : toast.tone === 'info' ? (
            <Info className="w-4 h-4 text-[#93C5FD] shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-[#C4B5FD] shrink-0" />
          )}
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
