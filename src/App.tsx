import React, { useState } from 'react';
import { AuthProvider, useAuth } from './services/authContext';
import { AnimatedBackground } from './components/common/AnimatedBackground';
import { LoginScreen } from './components/auth/LoginScreen';
import { Sidebar } from './components/common/Sidebar';
import { Header } from './components/common/Header';
import { CommandPalette } from './components/common/CommandPalette';
import { Toast } from './components/common/Toast';

// Component Views
import { AdminDashboard } from './components/dashboard/AdminDashboard';
import { TeamADashboard } from './components/dashboard/TeamADashboard';
import { TeamBDashboard } from './components/dashboard/TeamBDashboard';
import { LeadManagement } from './components/leads/LeadManagement';
import { TeamManagement } from './components/teams/TeamManagement';
import { ContributionTracker } from './components/teams/ContributionTracker';
import { CommissionTracker } from './components/commission/CommissionTracker';
import { BillingRevenue } from './components/billing/BillingRevenue';
import { ClientManagement } from './components/clients/ClientManagement';
import { ProjectManagement } from './components/projects/ProjectManagement';
import { TaskKanban } from './components/tasks/TaskKanban';
import { TimeTrackerWidget } from './components/timetracker/TimeTrackerWidget';
import { ReportsAnalytics } from './components/analytics/ReportsAnalytics';
import { AiIntelligenceLayer } from './components/ai/AiIntelligenceLayer';
import { AuditLogViewer } from './components/settings/AuditLogViewer';
import { SettingsPage } from './components/settings/SettingsPage';

const AppContent: React.FC = () => {
  const { isAuthenticated, role, activeSection, toastMessage } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [showCommandPalette, setShowCommandPalette] = useState(false);

  if (!isAuthenticated) {
    return (
      <div className="relative min-h-screen">
        <AnimatedBackground />
        <LoginScreen />
        <Toast message={toastMessage} />
      </div>
    );
  }

  const renderView = () => {
    switch (activeSection) {
      case 'Overview':
        if (role === 'TEAM_A') return <TeamADashboard />;
        if (role === 'TEAM_B') return <TeamBDashboard />;
        return <AdminDashboard />;
      case 'Leads':
        return role === 'TEAM_A' ? <TeamADashboard /> : <LeadManagement />;
      case 'Lead Journey':
        return <LeadManagement />;
      case 'Follow-ups':
        return <TeamBDashboard />;
      case 'Clients':
        return <ClientManagement />;
      case 'Projects':
        return <ProjectManagement />;
      case 'Tasks':
        return <TaskKanban />;
      case 'Time Tracker':
        return <TimeTrackerWidget />;
      case 'Team':
        return <TeamManagement />;
      case 'Contributions':
        return <ContributionTracker />;
      case 'Commission':
        return <CommissionTracker />;
      case 'Billing':
        return <BillingRevenue />;
      case 'Analytics':
        return <ReportsAnalytics />;
      case 'AI Intelligence':
        return <AiIntelligenceLayer />;
      case 'Audit Log':
        return <AuditLogViewer />;
      case 'Settings':
        return <SettingsPage />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <div className="relative min-h-screen bg-[#080A0F] text-[#F5F7FA]">
      <AnimatedBackground />

      <div className="relative z-10 flex min-h-screen">
        {/* Navigation Sidebar */}
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

        {/* Main Content Workspace */}
        <div className={`flex-1 flex flex-col transition-all duration-300 ${collapsed ? 'pl-20' : 'pl-64'}`}>
          <Header onOpenCommandPalette={() => setShowCommandPalette(true)} />

          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
            {renderView()}
          </main>
        </div>
      </div>

      {/* Global Command Palette & Toast Notifications */}
      <CommandPalette isOpen={showCommandPalette} onClose={() => setShowCommandPalette(false)} />
      <Toast message={toastMessage} />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
