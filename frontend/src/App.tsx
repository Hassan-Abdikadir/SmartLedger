import { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { Navbar } from './components/landing/Navbar';
import { Hero } from './components/landing/Hero';
import { FeaturesSection } from './components/landing/FeaturesSection';
import { RolesSection } from './components/landing/RolesSection';
import { PricingSection } from './components/landing/PricingSection';
import { TestimonialsSection } from './components/landing/TestimonialsSection';
import { CtaBanner } from './components/landing/CtaBanner';
import { Footer } from './components/landing/Footer';
import { AuthModal } from './components/AuthModal';
import { DashboardView } from './components/dashboard/DashboardView';

export function App() {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');
  const [dashboardRole, setDashboardRole] = useState('owner');
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup');

  const openAuth = (mode: 'login' | 'signup') => {
    setAuthMode(mode);
    setAuthOpen(true);
  };

  const openDashboardWithRole = (roleId = 'owner') => {
    setDashboardRole(roleId);
    setView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ThemeProvider>
      <LanguageProvider>
        {view === 'dashboard' ? (
          <DashboardView
            initialRole={dashboardRole}
            onBackToLanding={() => setView('landing')}
          />
        ) : (
          <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#050b16] dark:text-slate-100">
            <Navbar
              onOpenAuth={openAuth}
              onOpenDashboard={() => openDashboardWithRole('owner')}
            />
            <main>
              <Hero
                onOpenAuth={openAuth}
                onOpenDashboard={() => openDashboardWithRole('owner')}
              />
              <FeaturesSection />
              <RolesSection onSelectRoleDemo={openDashboardWithRole} />
              <PricingSection onOpenAuth={openAuth} />
              <TestimonialsSection />
              <CtaBanner onOpenAuth={openAuth} />
            </main>
            <Footer />

            <AuthModal
              open={authOpen}
              mode={authMode}
              onClose={() => setAuthOpen(false)}
              onSwitchMode={(m) => setAuthMode(m)}
              onSuccess={() => {
                setAuthOpen(false);
                openDashboardWithRole('owner');
              }}
            />
          </div>
        )}
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
